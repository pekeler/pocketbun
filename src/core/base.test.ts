// Ported from pocketbase/core/base_test.go.

import { describe, expect, it } from "bun:test";
import { mkdtemp, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as slog from "../internal/compat/slog.ts";
import { newTestApp } from "../tests/app.ts";
import { DbxDatabase } from "../tools/dbx/database.ts";
import { BatchHandler } from "../tools/logger/batch_handler.ts";
import { Sendmail } from "../tools/mailer/sendmail.ts";
import { SMTPClient } from "../tools/mailer/smtp.ts";
import { BaseApp } from "./base.ts";
import { NewBaseCollection } from "./collection_model.ts";
import { StoreKeyCachedCollections } from "./collection_query.ts";
import { BootstrapEvent, TerminateEvent } from "./events.ts";
import { TextField } from "./field_text.ts";
import { NewRecord } from "./record_model.ts";
import { setExecveForTests } from "./syscall.ts";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForCondition(predicate: () => boolean, timeoutMs: number, stepMs = 50): Promise<boolean> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (predicate()) {
      return true;
    }
    await sleep(stepMs);
  }
  return predicate();
}

function hasDb(getter: () => unknown): boolean {
  try {
    return getter() != null;
  } catch {
    return false;
  }
}

function execSql(db: DbxDatabase, sql: string): void {
  if (/^\s*(select|with)\b/i.test(sql)) {
    void db.query(sql).get();
    return;
  }
  db.run(sql);
}

describe("BaseApp", () => {
  it("NewBaseApp", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({
      dataDir,
      encryptionEnv: "test_env",
      isDev: true,
    });

    expect(app.DataDir()).toBe(dataDir);
    expect(app.encryptionEnv()).toBe("test_env");
    expect(app.IsDev()).toBe(true);
    expect(app.store()).not.toBeNull();
    expect(app.settings()).not.toBeNull();
    expect(app.SubscriptionsBroker()).not.toBeNull();
    expect(app.Cron()).not.toBeNull();

    await rm(dataDir, { recursive: true, force: true });
  });

  it("ForMigrations skips custom hooks while collection migrations still persist", async () => {
    const { app, cleanup } = await newTestApp(undefined, { bindEventCounters: false });
    try {
      let customHookCalls = 0;
      app.OnCollectionUpdate().BindFunc(() => {
        customHookCalls++;
        return new Error("custom collection hook failed");
      });

      const blocked = app.FindCollectionByNameOrId("demo1");
      blocked.Fields.Add(Object.assign(new TextField(), { Name: "blocked_field" }));
      const blockedErr = app.SaveSync(blocked);
      expect(blockedErr?.message).toBe("custom collection hook failed");
      expect(customHookCalls).toBe(1);
      expect(app.TableColumns("demo1")).not.toContain("blocked_field");

      const collection = app.FindCollectionByNameOrId("demo1");
      collection.Fields.Add(Object.assign(new TextField(), { Name: "migration_field" }));
      const migrationApp = app.ForMigrations();

      const migrationErr = migrationApp.SaveSync(collection);
      expect(migrationErr).toBeNull();
      expect(customHookCalls).toBe(1);
      expect(app.TableColumns("demo1")).toContain("migration_field");
    } finally {
      await cleanup();
    }
  });

  it("BaseAppOnHookAliases", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });

    try {
      const methods = app as unknown as Record<string, (...args: unknown[]) => unknown>;
      const onMethodNames = Object.getOwnPropertyNames(BaseApp.prototype).filter((name) => {
        return name.startsWith("On") && typeof methods[name] === "function";
      });

      for (const onMethodName of onMethodNames) {
        const aliasMethodName = `${onMethodName.slice(0, 1).toLowerCase()}${onMethodName.slice(1)}`;
        const aliasMethod = methods[aliasMethodName];
        if (typeof aliasMethod !== "function") {
          throw new Error(`Missing lowercase alias ${aliasMethodName} for ${onMethodName}`);
        }

        const upperMethod = methods[onMethodName];
        if (typeof upperMethod !== "function") {
          throw new Error(`Missing hook method ${onMethodName}`);
        }
        const upperResult = upperMethod.call(app);
        const aliasResult = aliasMethod.call(app);
        expect(aliasResult).toBe(upperResult);
      }

      const onModelCreate = methods.onModelCreate;
      if (typeof onModelCreate !== "function") {
        throw new Error("Missing onModelCreate alias");
      }
      const modelHook = onModelCreate.call(app, "users", "admins") as { CanTriggerOn: (tags: string[]) => boolean };
      expect(modelHook.CanTriggerOn(["users"])).toBe(true);
      expect(modelHook.CanTriggerOn(["missing"])).toBe(false);

      const onRecordRequestOTPRequest = methods.onRecordRequestOTPRequest;
      if (typeof onRecordRequestOTPRequest !== "function") {
        throw new Error("Missing onRecordRequestOTPRequest alias");
      }
      const otpHook = onRecordRequestOTPRequest.call(app, "users") as { CanTriggerOn: (tags: string[]) => boolean };
      expect(otpHook.CanTriggerOn(["users"])).toBe(true);
      expect(otpHook.CanTriggerOn(["missing"])).toBe(false);
    } finally {
      await rm(dataDir, { recursive: true, force: true });
    }
  });

  it("BaseAppBootstrap", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    await rm(dataDir, { recursive: true, force: true });

    const app = new BaseApp({ dataDir });

    expect(app.isBootstrapped()).toBe(false);
    app.bootstrap();
    expect(app.isBootstrapped()).toBe(true);

    const statInfo = await stat(dataDir);
    expect(statInfo.isDirectory()).toBe(true);

    expect(hasDb(() => app.db())).toBe(true);
    expect(hasDb(() => app.auxDb())).toBe(true);
    const busyTimeout = app.db().query("PRAGMA busy_timeout").get() as { timeout?: number } | undefined;
    expect(busyTimeout?.timeout).toBe(10000);
    const journalMode = app.db().query("PRAGMA journal_mode").get() as { journal_mode?: string } | undefined;
    expect((journalMode?.journal_mode ?? "").toLowerCase()).toBe("wal");
    const journalSizeLimit = app.db().query("PRAGMA journal_size_limit").get() as { journal_size_limit?: number } | undefined;
    expect(journalSizeLimit?.journal_size_limit).toBe(200000000);
    const synchronous = app.db().query("PRAGMA synchronous").get() as { synchronous?: number } | undefined;
    expect(synchronous?.synchronous).toBe(1);
    const foreignKeys = app.db().query("PRAGMA foreign_keys").get() as { foreign_keys?: number } | undefined;
    expect(foreignKeys?.foreign_keys).toBe(1);
    const tempStore = app.db().query("PRAGMA temp_store").get() as { temp_store?: number } | undefined;
    expect(tempStore?.temp_store).toBe(2);
    const cacheSize = app.db().query("PRAGMA cache_size").get() as { cache_size?: number } | undefined;
    expect(cacheSize?.cache_size).toBe(-32000);
    expect(app.settings()).not.toBeNull();
    expect(app.Logger()).not.toBeNull();
    expect(app.store().get(StoreKeyCachedCollections)).not.toBeUndefined();

    await app.clearBootstrap();

    expect(hasDb(() => app.db())).toBe(false);
    expect(hasDb(() => app.auxDb())).toBe(false);
    expect(app.settings()).not.toBeNull();
    expect(app.Logger()).not.toBeNull();
    expect(app.store().get(StoreKeyCachedCollections)).not.toBeUndefined();

    await rm(dataDir, { recursive: true, force: true });
  });

  it("async record persistence yields on a lock without cluster mode", async () => {
    const { app, cleanup } = await newTestApp();
    const blocker = new DbxDatabase(join(app.DataDir(), "data.db"));
    try {
      const db = app.db() as DbxDatabase;
      const setBusyTimeout = db.setBusyTimeout.bind(db);
      const timeouts: number[] = [];
      let released = false;
      db.setBusyTimeout = (timeoutMs) => {
        timeouts.push(timeoutMs);
        setBusyTimeout(timeoutMs);
        if (timeoutMs === 0 && timeouts.length === 1) {
          setTimeout(() => {
            blocker.run("ROLLBACK");
            released = true;
          }, 20);
        }
      };

      blocker.run("BEGIN IMMEDIATE");
      const record = NewRecord(app.FindCollectionByNameOrId("demo2"));
      record.Set("title", "busy timeout test");

      expect(await app.Save(record)).toBeNull();
      expect(released).toBe(true);
      expect(timeouts.length).toBeGreaterThan(2);
      expect(timeouts.every((timeout, index) => timeout === (index % 2 === 0 ? 0 : 10_000))).toBe(true);
      expect((db.query("PRAGMA busy_timeout").get() as { timeout: number }).timeout).toBe(10_000);
    } finally {
      try {
        blocker.run("ROLLBACK");
      } catch {
        // already released
      }
      blocker.close();
      await cleanup();
    }
  });

  it("BaseAppBootstrapAsync", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    await rm(dataDir, { recursive: true, force: true });

    const app = new BaseApp({ dataDir });

    expect(app.isBootstrapped()).toBe(false);
    await app.bootstrapAsync();
    expect(app.isBootstrapped()).toBe(true);

    const statInfo = await stat(dataDir);
    expect(statInfo.isDirectory()).toBe(true);

    expect(hasDb(() => app.db())).toBe(true);
    expect(hasDb(() => app.auxDb())).toBe(true);

    await app.clearBootstrap();
    await rm(dataDir, { recursive: true, force: true });
  });

  it("BaseAppBootstrapDevSQLLogger", async () => {
    const scenarios = [
      { name: "dev mode", isDev: true, hasLogger: true },
      { name: "nondev mode", isDev: false, hasLogger: false },
    ];

    for (const scenario of scenarios) {
      const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
      const app = new BaseApp({ dataDir, isDev: scenario.isDev });

      try {
        app.bootstrap();

        const db = app.db() as DbxDatabase;
        expect(typeof db.QueryLogFunc === "function").toBe(scenario.hasLogger);

        if (scenario.hasLogger) {
          const queries: Array<{ sql: string; durationMs: number | undefined }> = [];
          db.QueryLogFunc = (sql, durationMs) => {
            queries.push({ sql, durationMs });
          };

          void db.query("select 1").get();

          expect(queries.length).toBeGreaterThan(0);
          expect(queries[0]?.sql).toBe("select 1");
          expect(typeof queries[0]?.durationMs).toBe("number");
        }
      } finally {
        await app.clearBootstrap();
        await rm(dataDir, { recursive: true, force: true });
      }
    }
  });

  it("BaseAppResetBootstrapStateRemovesWalAndShmFiles", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    await rm(dataDir, { recursive: true, force: true });

    const app = new BaseApp({ dataDir });
    await app.bootstrapAsync();

    app.db().run("create table if not exists _pb_reset_cleanup_check (id integer primary key)");
    app.db().run("insert into _pb_reset_cleanup_check default values");
    app.auxDb().run("create table if not exists _pb_reset_cleanup_check (id integer primary key)");
    app.auxDb().run("insert into _pb_reset_cleanup_check default values");

    const before = await readdir(dataDir);
    expect(before.includes("data.db-wal")).toBe(true);
    expect(before.includes("data.db-shm")).toBe(true);
    expect(before.includes("auxiliary.db-wal")).toBe(true);
    expect(before.includes("auxiliary.db-shm")).toBe(true);

    await app.clearBootstrap();

    const after = await readdir(dataDir);
    expect(after.includes("data.db-wal")).toBe(false);
    expect(after.includes("data.db-shm")).toBe(false);
    expect(after.includes("auxiliary.db-wal")).toBe(false);
    expect(after.includes("auxiliary.db-shm")).toBe(false);

    await rm(dataDir, { recursive: true, force: true });
  });

  it.serial("BaseAppRestart", async () => {
    if (process.platform === "win32") {
      return;
    }

    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });
    app.bootstrap();

    const terminateIsRestartValues: boolean[] = [];
    app.OnTerminate().Bind({
      Id: "__pbBaseAppRestartTestTerminate__",
      Func: (event) => {
        terminateIsRestartValues.push(event.IsRestart);
        return event.Next();
      },
    });

    const stubErr = new Error("execve stub failed");
    const capturedExecve: Array<{ argv0: string; argv: string[]; envv: string[] }> = [];

    setExecveForTests((argv0, argv, envv) => {
      capturedExecve.push({
        argv0,
        argv: [...argv],
        envv: [...envv],
      });
      return stubErr;
    });

    try {
      const restartErr = app.Restart();
      if (restartErr === null) {
        // Sync Restart may return null when terminate hooks resolve asynchronously.
        await sleep(20);
      } else {
        expect(restartErr).toBe(stubErr);
      }

      expect(capturedExecve.length).toBe(1);
      const execveCall = capturedExecve[0];
      if (!execveCall) {
        throw new Error("execve call was not captured");
      }
      expect(app.isBootstrapped()).toBe(true);
      expect(terminateIsRestartValues.includes(true)).toBe(true);
      expect(execveCall.argv0.length).toBeGreaterThan(0);
      expect(execveCall.argv.length).toBeGreaterThan(0);
      expect(execveCall.argv[0]).toBe(execveCall.argv0);
      expect(execveCall.envv.length).toBeGreaterThan(0);
    } finally {
      setExecveForTests(null);
      await app.clearBootstrap();
      await rm(dataDir, { recursive: true, force: true });
    }
  });

  it.serial("BaseAppRestartAsync", async () => {
    if (process.platform === "win32") {
      return;
    }

    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });
    await app.bootstrapAsync();

    const terminateIsRestartValues: boolean[] = [];
    app.OnTerminate().Bind({
      Id: "__pbBaseAppRestartAsyncTestTerminate__",
      Func: (event) => {
        terminateIsRestartValues.push(event.IsRestart);
        return event.Next();
      },
    });

    const stubErr = new Error("execve stub failed");
    const capturedExecve: Array<{ argv0: string; argv: string[]; envv: string[] }> = [];

    setExecveForTests((argv0, argv, envv) => {
      capturedExecve.push({
        argv0,
        argv: [...argv],
        envv: [...envv],
      });
      return stubErr;
    });

    try {
      const restartErr = await app.RestartAsync();
      expect(restartErr).toBe(stubErr);
      expect(app.isBootstrapped()).toBe(true);
      expect(terminateIsRestartValues.includes(true)).toBe(true);

      expect(capturedExecve.length).toBe(1);
      const execveCall = capturedExecve[0];
      if (!execveCall) {
        throw new Error("execve call was not captured");
      }
      expect(execveCall.argv0.length).toBeGreaterThan(0);
      expect(execveCall.argv.length).toBeGreaterThan(0);
      expect(execveCall.argv[0]).toBe(execveCall.argv0);
      expect(execveCall.envv.length).toBeGreaterThan(0);
    } finally {
      setExecveForTests(null);
      await app.clearBootstrap();
      await rm(dataDir, { recursive: true, force: true });
    }
  });

  it.serial("BaseAppCronCleanupJobsIgnoreTeardownState", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });
    app.bootstrap();

    const cleanupJobs = app
      .Cron()
      .Jobs()
      .filter((job) => job.Id() === "__pbOTPCleanup__" || job.Id() === "__pbMFACleanup__");

    expect(cleanupJobs.length).toBe(2);

    const unhandled: unknown[] = [];
    const onUnhandled = (reason: unknown) => {
      unhandled.push(reason);
    };

    process.on("unhandledRejection", onUnhandled);
    try {
      await app.clearBootstrap();

      for (const job of cleanupJobs) {
        job.Run();
      }

      await sleep(10);
      expect(unhandled.length).toBe(0);
    } finally {
      process.off("unhandledRejection", onUnhandled);
      await rm(dataDir, { recursive: true, force: true });
    }
  });

  it("NewBaseAppTx", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });
    app.bootstrap();

    const mustNotHaveTx = (ctxApp: BaseApp) => {
      expect(ctxApp.IsTransactional()).toBe(false);
      expect(ctxApp.TxInfo()).toBeNull();
    };

    const mustHaveTx = (ctxApp: BaseApp) => {
      expect(ctxApp.IsTransactional()).toBe(true);
      expect(ctxApp.TxInfo()).not.toBeNull();
    };

    mustNotHaveTx(app);

    await app.RunInTransaction(async (txApp) => {
      mustHaveTx(txApp as BaseApp);
      return null;
    });

    mustNotHaveTx(app);

    await app.clearBootstrap();
    await rm(dataDir, { recursive: true, force: true });
  });

  it("BaseAppNewMailClient", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir, encryptionEnv: "pb_test_env" });

    const client1 = app.NewMailClient();
    expect(client1).toBeInstanceOf(Sendmail);
    expect(client1.OnSend().Length()).toBeGreaterThan(0);

    app.settings().smtp.enabled = true;

    const client2 = app.NewMailClient();
    expect(client2).toBeInstanceOf(SMTPClient);
    expect(client2.OnSend().Length()).toBeGreaterThan(0);

    await rm(dataDir, { recursive: true, force: true });
  });

  it("BaseAppNewFilesystem", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });

    await using local = app.NewFilesystem();
    expect(local).not.toBeNull();

    await using localAsync = await app.NewFilesystemAsync();
    expect(localAsync).not.toBeNull();

    app.settings().s3.enabled = true;
    let s3Err: Error | null = null;
    try {
      app.NewFilesystem();
    } catch (err) {
      s3Err = err as Error;
    }
    expect(s3Err).not.toBeNull();

    let s3AsyncErr: Error | null = null;
    try {
      await app.NewFilesystemAsync();
    } catch (err) {
      s3AsyncErr = err as Error;
    }
    expect(s3AsyncErr).not.toBeNull();

    await rm(dataDir, { recursive: true, force: true });
  });

  it("BaseAppNewBackupsFilesystem", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
    const app = new BaseApp({ dataDir });

    await using local = app.NewBackupsFilesystem();
    expect(local).not.toBeNull();

    await using localAsync = await app.NewBackupsFilesystemAsync();
    expect(localAsync).not.toBeNull();

    app.settings().backups.s3.enabled = true;
    let s3Err: Error | null = null;
    try {
      app.NewBackupsFilesystem();
    } catch (err) {
      s3Err = err as Error;
    }
    expect(s3Err).not.toBeNull();

    let s3AsyncErr: Error | null = null;
    try {
      await app.NewBackupsFilesystemAsync();
    } catch (err) {
      s3AsyncErr = err as Error;
    }
    expect(s3AsyncErr).not.toBeNull();

    await rm(dataDir, { recursive: true, force: true });
  });

  it.serial("BaseAppLoggerWrites", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const resetErr = app.DeleteOldLogs(new Date());
      expect(resetErr).toBeNull();

      const logsThreshold = 200;
      const totalLogs = () => app.LogQuery().Select("count(*)").Row<number>() ?? 0;

      app.settings().logs.maxDays = 0;
      for (let i = 0; i < logsThreshold + 1; i += 1) {
        app.Logger().Error("test");
      }
      expect(totalLogs()).toBe(0);

      app.settings().logs.maxDays = 1;
      for (let i = 0; i < logsThreshold - 1; i += 1) {
        app.Logger().Error("test");
      }
      expect(totalLogs()).toBe(0);

      app.Logger().Error("test");
      await sleep(100);
      app.Logger().Error("test");

      const reachedBatchThreshold = await waitForCondition(() => totalLogs() >= logsThreshold, 15000, 100);
      expect(reachedBatchThreshold).toBe(true);

      const reachedTimedFlush = await waitForCondition(() => totalLogs() >= logsThreshold + 1, 15000, 100);
      expect(reachedTimedFlush).toBe(true);
    } finally {
      await cleanup();
    }
  });

  it("BaseAppClearBootstrap lifecycle and aliases", async () => {
    const dataDir = await mkdtemp(join(tmpdir(), "pb_clear_bootstrap_"));
    const app = new BaseApp({ dataDir });
    const states: boolean[] = [];
    const id = app.onBootstrapClear().BindFunc(async (e) => {
      expect(e.App).toBe(app);
      states.push(e.App.isBootstrapped());
      await Promise.resolve();
      await e.Next();
      states.push(e.App.isBootstrapped());
    });
    try {
      await app.clearBootstrap();
      expect(states).toEqual([]);
      await app.bootstrapAsync();
      app.Cron().Start();
      expect(app.Cron().HasStarted()).toBe(true);
      // eslint-disable-next-line @typescript-eslint/no-deprecated -- regression coverage for the compatibility alias
      await app.resetBootstrapState();
      expect(states).toEqual([true, false]);
      expect(app.Cron().HasStarted()).toBe(false);
      await app.ClearBootstrap();
      expect(states).toEqual([true, false]);
      await app.bootstrapAsync();
      app.onBootstrapClear().Unbind(id);
      const failure = new Error("cleanup rejected");
      const rejectId = app.onBootstrapClear().BindFunc(() => failure);
      expect(() => app.clearBootstrap()).toThrow("cleanup rejected");
      await expect(app.bootstrapAsync()).rejects.toThrow("cleanup rejected");
      expect(app.isBootstrapped()).toBe(true);
      app.onBootstrapClear().Unbind(rejectId);
      const stopId = app.onBootstrapClear().BindFunc(() => null);
      await app.clearBootstrap();
      expect(app.isBootstrapped()).toBe(true);
      app.onBootstrapClear().Unbind(stopId);
      await app.ClearBootstrap();
      expect(app.isBootstrapped()).toBe(false);
    } finally {
      app.onBootstrapClear().UnbindAll();
      await app.clearBootstrap();
      await rm(dataDir, { recursive: true, force: true });
    }
  });

  // Ported from TestBaseAppLoggerWritesAwaited: the existing logger test covers the timer.
  it("BaseAppLoggerWritesAwaited rebootstrap and auxiliary transaction", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      expect(app.DeleteOldLogs(new Date())).toBeNull();
      app.settings().logs.maxDays = 1;
      expect(await app.Save(app.settings())).toBeNull();
      const count = () => app.LogQuery().Select("count(*)").Row<number>() ?? 0;
      app.Logger().Error("before clear");
      await app.bootstrapAsync();
      expect(count()).toBe(1);

      expect(
        await app.AuxRunInTransaction(async (txApp) => {
          // Hold the auxiliary write lock while the batch reaches its threshold.
          txApp.auxDb().run("UPDATE _logs SET message = message");
          for (let i = 0; i < 200; i++) txApp.Logger().Error("inside transaction");
          await Promise.resolve();
          return null;
        }),
      ).toBeNull();
      expect(await waitForCondition(() => count() === 201, 5000)).toBe(true);
      // Manually triggering the cleanup hook inside an AUX transaction must not wait for its own lock.
      expect(
        await app.AuxRunInTransaction(async (txApp) => {
          txApp.auxDb().run("UPDATE _logs SET message = message");
          app.Logger().Error("manual clear hook");
          await app.onBootstrapClear().Trigger(new BootstrapEvent(txApp));
          return null;
        }),
      ).toBeNull();
      expect(await waitForCondition(() => count() === 202, 5000)).toBe(true);
      // Flush both an in-flight batch and a final queued record before closing the worker.
      for (let i = 0; i < 201; i++) app.Logger().Error("before rebootstrap");
      await app.bootstrapAsync();
      expect(count()).toBe(403);
    } finally {
      await cleanup();
    }
  }, 15000);

  it("BaseAppRefreshSettingsLoggerMinLevelEnabled", async () => {
    const scenarios = [
      {
        name: "dev mode",
        isDev: true,
        level: 4,
        expectations: new Map([
          [3, true],
          [4, true],
          [5, true],
        ]),
      },
      {
        name: "nondev mode",
        isDev: false,
        level: 4,
        expectations: new Map([
          [3, false],
          [4, true],
          [5, true],
        ]),
      },
    ];

    for (const scenario of scenarios) {
      const dataDir = await mkdtemp(join(tmpdir(), "pb_base_app_test_data_dir_"));
      const app = new BaseApp({ dataDir, isDev: scenario.isDev });
      app.bootstrap();

      const handler = app.Logger().Handler();
      if (!(handler instanceof BatchHandler)) {
        const handlerName =
          handler && typeof handler === "object" && "constructor" in handler
            ? ((handler as { constructor?: { name?: string } }).constructor?.name ?? "object")
            : typeof handler;

        throw new Error(`Expected BatchHandler, got ${handlerName}`);
      }

      app.settings().logs.minLevel = scenario.level;
      const saveErr = await app.Save(app.settings());
      expect(saveErr).toBeNull();

      for (const [level, enabled] of scenario.expectations.entries()) {
        expect(handler.Enabled({}, new slog.Level(level))).toBe(enabled);
      }

      await app.clearBootstrap();
      await rm(dataDir, { recursive: true, force: true });
    }
  });

  it("BaseAppDBDualBuilder", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const db = app.db() as DbxDatabase;
      const queries: string[] = [];
      db.QueryLogFunc = (sql) => {
        queries.push(sql);
      };

      const regularTests = [
        { query: "  \n  sEleCt 1" },
        { query: "With abc(x) AS (select 2) SELECT x FROM abc" },
        { query: "create table t1(x int)" },
        { query: "insert into t1(x) values(1)" },
        { query: "update t1 set x = 2" },
        { query: "delete from t1" },
      ];

      const txTests = [
        { query: "select 3" },
        { query: " \n WITH abc(x) AS (select 4) SELECT x FROM abc" },
        { query: "create table t2(x int)" },
        { query: "insert into t2(x) values(1)" },
        { query: "update t2 set x = 2" },
        { query: "delete from t2" },
      ];

      for (const item of regularTests) {
        execSql(db, item.query);
      }

      await app.RunInTransaction(async (txApp) => {
        const txDb = txApp.db() as DbxDatabase;
        for (const item of txTests) {
          execSql(txDb, item.query);
        }
        return null;
      });

      const allQueries = [...regularTests, ...txTests].map((item) => item.query);
      for (const query of allQueries) {
        expect(queries.includes(query)).toBe(true);
      }
    } finally {
      await cleanup();
    }
  });

  it("BaseAppAuxDBDualBuilder", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const db = app.auxDb() as DbxDatabase;
      const queries: string[] = [];
      db.QueryLogFunc = (sql) => {
        queries.push(sql);
      };

      const regularTests = [
        { query: "  \n  sEleCt 1" },
        { query: "With abc(x) AS (select 2) SELECT x FROM abc" },
        { query: "create table t1(x int)" },
        { query: "insert into t1(x) values(1)" },
        { query: "update t1 set x = 2" },
        { query: "delete from t1" },
      ];

      const txTests = [
        { query: "select 3" },
        { query: " \n WITH abc(x) AS (select 4) SELECT x FROM abc" },
        { query: "create table t2(x int)" },
        { query: "insert into t2(x) values(1)" },
        { query: "update t2 set x = 2" },
        { query: "delete from t2" },
      ];

      for (const item of regularTests) {
        execSql(db, item.query);
      }

      await app.AuxRunInTransaction(async (txApp) => {
        const txDb = txApp.auxDb() as DbxDatabase;
        for (const item of txTests) {
          execSql(txDb, item.query);
        }
        return null;
      });

      const allQueries = [...regularTests, ...txTests].map((item) => item.query);
      for (const query of allQueries) {
        expect(queries.includes(query)).toBe(true);
      }
    } finally {
      await cleanup();
    }
  });

  it("BaseAppTriggerOnTerminate", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const event = new TerminateEvent(app);
      app.OnTerminate().Trigger(event);
      app.OnTerminate().Trigger(event);
      app.OnTerminate().Trigger(event);
    } finally {
      await cleanup();
    }
  });

  it("BaseAppValidateUsesAsyncFieldValidatorOnlyInAsyncPath", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const collection = NewBaseCollection("async_validate");
      const field = Object.assign(new TextField(), {
        Id: "testfield",
        Name: "title",
      });

      field.ValidateValue = () => new Error("sync validator should not run");
      (field as unknown as { ValidateValueAsync: () => Promise<Error | null> }).ValidateValueAsync = async () => null;
      (field as unknown as { RequiresAsyncValidation: boolean }).RequiresAsyncValidation = true;

      collection.Fields.Add(field);

      const record = NewRecord(collection);
      record.Set("title", "test");

      const asyncErr = await app.Validate(record);
      expect(asyncErr).toBeNull();

      const syncErr = app.ValidateSync(record);
      expect(syncErr).not.toBeNull();
      expect(syncErr?.message.includes("requires async validation")).toBe(true);
    } finally {
      await cleanup();
    }
  });
});

it("WithContext shares hooks and databases but isolates context", async () => {
  const { app, cleanup } = await newTestApp();
  try {
    const original = app.Context() as { value: (key: string) => unknown };
    expect(original.value("pbBaseApp")).toBe(true);
    const ctx = { value: () => true };
    const scoped = app.withContext(ctx);
    expect(scoped.context()).toBe(ctx);
    expect(app.context()).toBe(original);
    expect(scoped.store()).toBe(app.store());
    expect(scoped.OnModelValidate().Length()).toBe(app.OnModelValidate().Length());
    for (const db of [scoped.ConcurrentDB(), scoped.NonconcurrentDB(), scoped.AuxConcurrentDB(), scoped.AuxNonconcurrentDB()]) {
      expect((db as DbxDatabase).newQuery("select 1").context()).toBe(ctx);
    }
    expect(
      await scoped.RunInTransaction(async (tx) => {
        const nested = tx.withContext({});
        expect(nested.ConcurrentDB()).toBe(nested.NonconcurrentDB());
        expect(nested.AuxConcurrentDB()).not.toBe(nested.AuxNonconcurrentDB());
        return null;
      }),
    ).toBeNull();
  } finally {
    await cleanup();
  }
});

it("context cancellation rolls back and context copies serialize transactions", async () => {
  const { TimeoutContext } = await import("../internal/compat/context.ts");
  const { app, cleanup } = await newTestApp();
  const ctx = new TimeoutContext(60);
  try {
    app.db().run("create table context_tx_test (value integer)");
    const scoped = app.withContext(ctx);
    const err = await scoped.RunInTransaction((tx) => {
      tx.db().run("insert into context_tx_test values (1)");
      ctx.cancel();
      return null;
    });
    expect(err?.message).toContain("context canceled");
    expect(app.NonconcurrentDB().inTransaction).toBe(false);
    expect(app.db().query("select * from context_tx_test").all()).toEqual([]);
    const order: number[] = [];
    const first = app.withContext({}).RunInTransaction(async () => {
      order.push(1);
      await sleep(20);
      order.push(2);
      return null;
    });
    const second = app.withContext({}).RunInTransaction(() => {
      order.push(3);
      return null;
    });
    expect(await Promise.all([first, second])).toEqual([null, null]);
    expect(order).toEqual([1, 2, 3]);
    expect(() => scoped.db().query("select 1").get()).toThrow("context canceled");
    expect(app.db().query("select 1").get()).toBeTruthy();
  } finally {
    ctx.cancel();
    await cleanup();
  }
});

it("fields and replaced hook apps use the supplied context", async () => {
  const { TimeoutContext } = await import("../internal/compat/context.ts");
  const { BoolField } = await import("./field_bool.ts");
  const { app, cleanup } = await newTestApp();
  const ctx = { test: true };
  try {
    const collection = NewBaseCollection("context_fields");
    collection.Fields.Add(Object.assign(new BoolField(), { Name: "flag" }));
    expect(await app.Save(collection)).toBeNull();
    const record = NewRecord(collection);
    const field = collection.Fields.GetByName("flag")!;
    let received: unknown;
    field.ValidateValue = (scoped) => {
      received = (scoped as BaseApp).Context();
      return null;
    };
    expect(await app.withContext(ctx).Validate(record)).toBeNull();
    expect(received).toBe(ctx);
    app.OnRecordCreate([collection.name]).BindFunc((event) => {
      event.App = event.App.withContext(new TimeoutContext(0));
      return event.Next();
    });
    const err = await app.Save(record);
    expect(err?.message).toContain("context deadline exceeded");
    expect(app.CountRecords(collection)).toBe(0);
  } finally {
    await cleanup();
  }
});

it("app-created filesystems and request signals inherit the app context", async () => {
  const { TimeoutContext } = await import("../internal/compat/context.ts");
  const { buildServeHandler } = await import("../apis/serve.ts");
  const { app, cleanup } = await newTestApp();
  const ctx = new TimeoutContext(60);
  try {
    const scoped = app.withContext(ctx);
    scoped.OnServe().BindFunc((event) => {
      event.Router.get("/context-signal", (request) => request.json(200, { aborted: request.request.signal.aborted }));
      return event.Next();
    });
    const handler = buildServeHandler(scoped);
    const systems = [
      scoped.NewFilesystem(),
      await scoped.NewFilesystemAsync!(),
      scoped.NewBackupsFilesystem(),
      await scoped.NewBackupsFilesystemAsync!(),
    ];
    ctx.cancel();
    for (const fsys of systems) {
      try {
        const error = await fsys.Upload(new Uint8Array([1]), "cancelled.txt").then(
          () => null,
          (err: unknown) => err,
        );
        expect(error).toBeInstanceOf(Error);
      } finally {
        await fsys.Close();
      }
    }
    const response = await handler(new Request("http://localhost/context-signal"));
    expect(await response.json()).toEqual({ aborted: true });
  } finally {
    ctx.cancel();
    await cleanup();
  }
});
