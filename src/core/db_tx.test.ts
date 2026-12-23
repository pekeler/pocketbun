// Ported from pocketbase/core/db_tx_test.go.

import { describe, expect, it } from "bun:test";
import { newTestApp } from "../tests/app.ts";
import { NowDateTime } from "../tools/types/index.ts";
import { CollectionNameSuperusers, NewBaseCollection } from "./collection_model.ts";
import { Log } from "./log_model.ts";
import { NewRecord } from "./record_model.ts";

describe("db tx", () => {
  it("commits both a read-then-write transaction and an overlapping record save", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const other = app.findRecordById("demo2", "achvryl401bhse3");
      other.Set("title", "outside");
      const read = Promise.withResolvers<void>();
      const tx = app.RunInTransaction(async (txApp) => {
        const record = txApp.findRecordById("demo2", "llvuca81nly1qls");
        read.resolve();
        // Give the independent save a turn after establishing the read snapshot.
        await Bun.sleep(0);
        record.Set("title", "inside");
        return txApp.Save(record);
      });

      await read.promise;
      expect(await Promise.all([tx, app.Save(other)])).toEqual([null, null]);
      expect(app.findRecordById("demo2", "llvuca81nly1qls").Get("title")).toBe("inside");
      expect(app.findRecordById("demo2", other.Id).Get("title")).toBe("outside");
    } finally {
      await cleanup();
    }
  });

  it("lets standalone model writes yield to transactions on both databases", async () => {
    await using managed = await newTestApp();
    const { app } = managed;
    // Saving settings prunes old logs. Keep this row even if AuxSave finishes first.
    app.settings().logs.maxDays = 1;
    const log = new Log();
    log.id = "tx_overlap_log";
    log.created = NowDateTime();
    log.level = app.settings().logs.minLevel;
    log.message = "outside";
    const collection = NewBaseCollection("tx_overlap");
    const started = Promise.withResolvers<void>();
    const tx = app.RunInTransaction((txApp) =>
      txApp.AuxRunInTransaction(async () => {
        started.resolve();
        await Bun.sleep(10);
        return null;
      }),
    );

    await started.promise;
    app.settings().meta.appName = "updated";
    const results = await Promise.all([tx, app.Save(app.settings()), app.Save(collection), app.AuxSave(log)]);
    expect(results).toEqual([null, null, null, null]);
    expect(app.settings().meta.appName).toBe("updated");
    expect(app.HasTable(collection.name)).toBeTrue();
    expect(app.auxDb().query("select message from _logs where id = ?").get(log.id)).toEqual({ message: "outside" });
  });

  it("waits for another writer without blocking Bun or replaying the transaction callback", async () => {
    const { app, cleanup } = await newTestApp();
    const writer = app.db();
    try {
      writer.run("BEGIN IMMEDIATE");
      writer.run("update demo2 set title = 'committed' where id = 'llvuca81nly1qls'");
      let calls = 0;
      const tx = app.withContext({}).RunInTransaction((txApp) => {
        calls++;
        expect(txApp.findRecordById("demo2", "llvuca81nly1qls").Get("title")).toBe("committed");
        return null;
      });
      await Bun.sleep(10);
      writer.run("COMMIT");
      expect(await tx).toBeNull();
      expect(calls).toBe(1);
      expect(app.NonconcurrentDB().query("PRAGMA busy_timeout").get()).toEqual({ timeout: 10_000 });
    } finally {
      if (writer.inTransaction) writer.run("ROLLBACK");
      await cleanup();
    }
  });

  it("waits for a competing writer before dropping an existing view", async () => {
    await using managed = await newTestApp();
    const { app } = managed;
    const view = app.FindCollectionByNameOrId("view2");
    view.ViewQuery = "select 1 as id, 2 as example";
    // Keep an accidental blocking DROP from stalling the test worker.
    app.db().run("PRAGMA busy_timeout = 0");
    const createFields = app.CreateViewFields.bind(app);
    let writer: Promise<Error | null> | undefined;
    app.CreateViewFields = async (query) => {
      const fields = await createFields(query);
      if (!writer) {
        const started = Promise.withResolvers<void>();
        writer = app.RunInTransaction(async () => {
          started.resolve();
          await Bun.sleep(0);
          return null;
        });
        await started.promise;
      }
      return fields;
    };
    const err = await app.SaveNoValidate(view);
    expect(await writer).toBeNull();
    expect(err).toBeNull();
    expect(app.db().query("select example from view2").get()).toEqual({ example: 2 });
  });

  it("queues asynchronous collection deletion behind an active transaction", async () => {
    await using managed = await newTestApp();
    const { app } = managed;
    const collection = NewBaseCollection("tx_delete");
    expect(await app.Save(collection)).toBeNull();
    const started = Promise.withResolvers<void>();
    const tx = app.RunInTransaction(async () => {
      started.resolve();
      await Bun.sleep(0);
      return null;
    });
    await started.promise;
    expect(await Promise.all([tx, app.Delete(collection)])).toEqual([null, null]);
    expect(app.HasTable(collection.name)).toBeFalse();
    expect(app.findCollectionById(collection.id)).toBeNull();
  });

  it("releases the transaction queue when canceled while waiting for the writer", async () => {
    await using managed = await newTestApp();
    const { app } = managed;
    const controller = new AbortController();
    app.db().run("BEGIN IMMEDIATE");
    try {
      const tx = app.withContext(controller.signal).RunInTransaction(() => new Error("unexpected callback"));
      await Bun.sleep(10);
      controller.abort();
      expect((await tx)?.message).toContain("context canceled");
    } finally {
      app.db().run("ROLLBACK");
    }
    expect(app.RunInTransactionSync(() => null)).toBeNull();
  });

  it("rejects competing sync writes without blocking the transaction that holds the lock", async () => {
    await using managed = await newTestApp();
    const { app } = managed;
    const record = app.findRecordById("demo2", "llvuca81nly1qls");
    const started = Promise.withResolvers<void>();
    const tx = app.RunInTransaction(async (txApp) => {
      started.resolve();
      await Bun.sleep(0);
      return txApp.SaveSync(record);
    });

    await started.promise;
    expect(app.withContext({}).SaveSync(record)?.message).toContain("another transaction is active");
    expect(app.DeleteSync(record)?.message).toContain("another transaction is active");
    expect(await tx).toBeNull();
    expect(app.SaveSync(record)).toBeNull();

    const log = new Log();
    log.id = "tx_sync_log";
    const auxStarted = Promise.withResolvers<void>();
    const auxTx = app.AuxRunInTransaction(async (txApp) => {
      auxStarted.resolve();
      await Bun.sleep(0);
      return txApp.AuxSaveSync(log);
    });
    await auxStarted.promise;
    expect(app.withContext({}).AuxSaveSync(log)?.message).toContain("another transaction is active");
    expect(app.AuxDeleteSync(log)?.message).toContain("another transaction is active");
    expect(await auxTx).toBeNull();
    expect(app.auxDb().query("select id from _logs where id = ?").get(log.id)).toEqual({ id: log.id });
  });

  it("isolates overlapping top-level async transactions", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      app.db().run("create table tx_overlap_test (value text primary key)");

      let releaseFirst = () => {};
      const firstMayFinish = new Promise<void>((resolve) => {
        releaseFirst = resolve;
      });
      let markFirstStarted = () => {};
      const firstStarted = new Promise<void>((resolve) => {
        markFirstStarted = resolve;
      });

      const first = app.RunInTransaction(async (txApp) => {
        txApp.db().run("insert into tx_overlap_test values ('committed')");
        markFirstStarted();
        await firstMayFinish;
        return null;
      });
      await firstStarted;

      expect(app.db().query("select count(*) as total from tx_overlap_test").get()).toEqual({ total: 0 });
      expect(app.RunInTransactionSync(() => null)?.message).toContain("asynchronous transaction is active");

      let secondEntered = false;
      const second = app.RunInTransaction((txApp) => {
        secondEntered = true;
        txApp.db().run("insert into tx_overlap_test values ('must-rollback')");
        return new Error("rollback second transaction");
      });
      await Promise.resolve();
      expect(secondEntered).toBe(false);

      releaseFirst();
      expect(await first).toBeNull();
      expect((await second)?.message).toBe("rollback second transaction");
      expect(app.db().query("select value from tx_overlap_test order by value").all()).toEqual([{ value: "committed" }]);
    } finally {
      await cleanup();
    }
  });

  it("RunInTransaction", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      await app.RunInTransaction(async (txApp) => {
        const superuser = txApp.FindAuthRecordByEmail(CollectionNameSuperusers, "test@example.com");

        return await txApp.RunInTransaction(async (tx2App) => {
          const err = await tx2App.Delete(superuser);
          if (err) {
            return err;
          }
          return new Error("test error");
        });
      });

      let exists: ReturnType<typeof app.FindAuthRecordByEmail> | null = null;
      try {
        exists = app.FindAuthRecordByEmail(CollectionNameSuperusers, "test@example.com");
      } catch {
        exists = null;
      }
      expect(exists).not.toBeNull();

      await app.RunInTransaction(async (txApp) => {
        const superuser = txApp.FindAuthRecordByEmail(CollectionNameSuperusers, "test@example.com");

        return await txApp.RunInTransaction(async (tx2App) => {
          return await tx2App.Delete(superuser);
        });
      });

      let removed: ReturnType<typeof app.FindAuthRecordByEmail> | null = null;
      try {
        removed = app.FindAuthRecordByEmail(CollectionNameSuperusers, "test@example.com");
      } catch {
        removed = null;
      }
      expect(removed).toBeNull();
    } finally {
      await cleanup();
    }
  });

  it("Transaction hooks calls on failure", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      let createHookCalls = 0;
      let updateHookCalls = 0;
      let deleteHookCalls = 0;
      let afterCreateHookCalls = 0;
      let afterUpdateHookCalls = 0;
      let afterDeleteHookCalls = 0;

      app.OnModelCreate().BindFunc((e) => {
        createHookCalls += 1;
        return e.Next();
      });

      app.OnModelUpdate().BindFunc((e) => {
        updateHookCalls += 1;
        return e.Next();
      });

      app.OnModelDelete().BindFunc((e) => {
        deleteHookCalls += 1;
        return e.Next();
      });

      app.OnModelAfterCreateSuccess().BindFunc((e) => {
        afterCreateHookCalls += 1;
        return e.Next();
      });

      app.OnModelAfterUpdateSuccess().BindFunc((e) => {
        afterUpdateHookCalls += 1;
        return e.Next();
      });

      app.OnModelAfterDeleteSuccess().BindFunc((e) => {
        afterDeleteHookCalls += 1;
        return e.Next();
      });

      const existingModel = app.FindAuthRecordByEmail(CollectionNameSuperusers, "test@example.com");

      await app.RunInTransaction(async (txApp1) => {
        return await txApp1.RunInTransaction(async (txApp2) => {
          const newModel = NewRecord(existingModel.collection());
          newModel.SetEmail("test_new1@example.com");
          newModel.SetPassword("1234567890");
          const createErr = await txApp2.Save(newModel);
          if (createErr) {
            return createErr;
          }

          const updateErr1 = await txApp2.Save(existingModel);
          if (updateErr1) {
            return updateErr1;
          }
          const updateErr2 = await txApp2.Save(existingModel);
          if (updateErr2) {
            return updateErr2;
          }

          const deleteErr = await txApp2.Delete(newModel);
          if (deleteErr) {
            return deleteErr;
          }

          return new Error("test_tx_error");
        });
      });

      expect(createHookCalls).toBe(1);
      expect(updateHookCalls).toBe(2);
      expect(deleteHookCalls).toBe(1);
      expect(afterCreateHookCalls).toBe(0);
      expect(afterUpdateHookCalls).toBe(0);
      expect(afterDeleteHookCalls).toBe(0);
    } finally {
      await cleanup();
    }
  });

  it("Transaction hooks calls on success", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      let createHookCalls = 0;
      let updateHookCalls = 0;
      let deleteHookCalls = 0;
      let afterCreateHookCalls = 0;
      let afterUpdateHookCalls = 0;
      let afterDeleteHookCalls = 0;

      app.OnModelCreate().BindFunc((e) => {
        createHookCalls += 1;
        return e.Next();
      });

      app.OnModelUpdate().BindFunc((e) => {
        updateHookCalls += 1;
        return e.Next();
      });

      app.OnModelDelete().BindFunc((e) => {
        deleteHookCalls += 1;
        return e.Next();
      });

      app.OnModelAfterCreateSuccess().BindFunc((e) => {
        if (e.App.IsTransactional()) {
          throw new Error("Expected e.App to be non-transactional");
        }
        afterCreateHookCalls += 1;
        return e.Next();
      });

      app.OnModelAfterUpdateSuccess().BindFunc((e) => {
        if (e.App.IsTransactional()) {
          throw new Error("Expected e.App to be non-transactional");
        }
        afterUpdateHookCalls += 1;
        return e.Next();
      });

      app.OnModelAfterDeleteSuccess().BindFunc((e) => {
        if (e.App.IsTransactional()) {
          throw new Error("Expected e.App to be non-transactional");
        }
        afterDeleteHookCalls += 1;
        return e.Next();
      });

      const existingModel = app.FindAuthRecordByEmail(CollectionNameSuperusers, "test@example.com");

      await app.RunInTransaction(async (txApp1) => {
        return await txApp1.RunInTransaction(async (txApp2) => {
          const newModel = NewRecord(existingModel.collection());
          newModel.SetEmail("test_new1@example.com");
          newModel.SetPassword("1234567890");
          const createErr = await txApp2.Save(newModel);
          if (createErr) {
            return createErr;
          }

          const updateErr1 = await txApp2.Save(existingModel);
          if (updateErr1) {
            return updateErr1;
          }
          const updateErr2 = await txApp2.Save(existingModel);
          if (updateErr2) {
            return updateErr2;
          }

          const deleteErr = await txApp2.Delete(newModel);
          if (deleteErr) {
            return deleteErr;
          }

          return null;
        });
      });

      expect(createHookCalls).toBe(1);
      expect(updateHookCalls).toBe(2);
      expect(deleteHookCalls).toBe(1);
      expect(afterCreateHookCalls).toBe(1);
      expect(afterUpdateHookCalls).toBe(2);
      expect(afterDeleteHookCalls).toBe(1);
    } finally {
      await cleanup();
    }
  });

  it("Transaction from inner create hook", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      app.OnRecordCreateExecute(["demo2"]).BindFunc(async (e) => {
        const originalApp = e.App;
        return await e.App.RunInTransaction(async (txApp) => {
          e.App = txApp;
          try {
            return (await e.Next()) as Error | null;
          } finally {
            e.App = originalApp;
          }
        });
      });

      app.OnRecordAfterCreateSuccess(["demo2"]).BindFunc(async (e) => {
        if (e.App.IsTransactional()) {
          throw new Error("Expected e.App to be non-transactional");
        }

        e.App.FindFirstRecordByFilter("demo2", "1=1");
        return await e.Next();
      });

      const collection = app.FindCollectionByNameOrId("demo2");
      const record = NewRecord(collection);
      record.Set("title", "test_inner_tx");

      const err = await app.Save(record);
      if (err) {
        throw err;
      }

      const expectedHookCalls: Record<string, number> = {
        OnRecordCreateExecute: 1,
        OnRecordAfterCreateSuccess: 1,
      };
      for (const [key, total] of Object.entries(expectedHookCalls)) {
        const found = app.eventCalls[key] ?? 0;
        expect(found).toBe(total);
      }
    } finally {
      await cleanup();
    }
  });

  it("Transaction from inner update hook", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      app.OnRecordUpdateExecute(["demo2"]).BindFunc(async (e) => {
        const originalApp = e.App;
        return await e.App.RunInTransaction(async (txApp) => {
          e.App = txApp;
          try {
            return (await e.Next()) as Error | null;
          } finally {
            e.App = originalApp;
          }
        });
      });

      app.OnRecordAfterUpdateSuccess(["demo2"]).BindFunc(async (e) => {
        if (e.App.IsTransactional()) {
          throw new Error("Expected e.App to be non-transactional");
        }

        e.App.FindFirstRecordByFilter("demo2", "1=1");
        return await e.Next();
      });

      const existingModel = app.FindFirstRecordByFilter("demo2", "1=1");

      const err = await app.Save(existingModel);
      if (err) {
        throw err;
      }

      const expectedHookCalls: Record<string, number> = {
        OnRecordUpdateExecute: 1,
        OnRecordAfterUpdateSuccess: 1,
      };
      for (const [key, total] of Object.entries(expectedHookCalls)) {
        const found = app.eventCalls[key] ?? 0;
        expect(found).toBe(total);
      }
    } finally {
      await cleanup();
    }
  });

  it("Transaction from inner delete hook", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      app.OnRecordDeleteExecute(["demo2"]).BindFunc(async (e) => {
        const originalApp = e.App;
        return await e.App.RunInTransaction(async (txApp) => {
          e.App = txApp;
          try {
            return (await e.Next()) as Error | null;
          } finally {
            e.App = originalApp;
          }
        });
      });

      app.OnRecordAfterDeleteSuccess(["demo2"]).BindFunc(async (e) => {
        if (e.App.IsTransactional()) {
          throw new Error("Expected e.App to be non-transactional");
        }

        e.App.FindFirstRecordByFilter("demo2", "1=1");
        return await e.Next();
      });

      const existingModel = app.FindFirstRecordByFilter("demo2", "1=1");

      const err = await app.Delete(existingModel);
      if (err) {
        throw err;
      }

      const expectedHookCalls: Record<string, number> = {
        OnRecordDeleteExecute: 1,
        OnRecordAfterDeleteSuccess: 1,
      };
      for (const [key, total] of Object.entries(expectedHookCalls)) {
        const found = app.eventCalls[key] ?? 0;
        expect(found).toBe(total);
      }
    } finally {
      await cleanup();
    }
  });
});
