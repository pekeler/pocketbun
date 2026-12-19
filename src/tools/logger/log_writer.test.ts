// PocketBun-only: tests LogWriter worker lifecycle and synchronous SQLite fallback.

import { Database } from "bun:sqlite";
import { describe, expect, it, spyOn } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LogWriter } from "./log_writer.ts";

describe("LogWriter", () => {
  it.serial("uses static worker URL, waits for termination, and closes repeatedly", async () => {
    const fakeWorker = new FakeWorker();
    let capturedUrl: string | URL | undefined;
    using workerSpy = spyOn(globalThis, "Worker");
    (
      workerSpy as unknown as { mockImplementation(implementation: (scriptURL: string | URL) => Worker): void }
    ).mockImplementation((scriptURL) => {
      capturedUrl = scriptURL;
      return fakeWorker as unknown as Worker;
    });

    const writer = new LogWriter("unused.db");
    expect(String(capturedUrl)).toEndWith("/log_writer_worker.js");

    let resolved = false;
    const closePromise = writer.close().then(() => {
      resolved = true;
    });
    await Bun.sleep(0);

    expect(fakeWorker.terminateCalls).toBe(1);
    expect(resolved).toBe(false);

    fakeWorker.dispatchEvent(new Event("close"));
    await closePromise;
    await writer.close();

    expect(resolved).toBe(true);
    expect(fakeWorker.terminateCalls).toBe(1);
  });

  it.serial("falls back to synchronous SQLite when Worker fails during init", async () => {
    const dir = mkdtempSync(join(tmpdir(), "pb-log-writer-fallback-"));
    const dbPath = join(dir, "logs.db");
    try {
      const setupDb = new Database(dbPath);
      setupDb.run("CREATE TABLE items (name TEXT)");
      setupDb.close();

      const failingWorker = new FailingWorker();
      using workerSpy = spyOn(globalThis, "Worker");
      (workerSpy as unknown as { mockImplementation(implementation: () => Worker): void }).mockImplementation(
        () => failingWorker as unknown as Worker,
      );

      const writer = new LogWriter(dbPath);
      const err = await writer.run("INSERT INTO {{items}} ([[name]]) VALUES (?)", ["fallback"]);
      expect(err).toBeNull();
      await writer.close();

      const verifyDb = new Database(dbPath);
      const rows = verifyDb.query("SELECT name FROM items").all() as Array<{ name: string }>;
      verifyDb.close();
      expect(rows).toEqual([{ name: "fallback" }]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it.serial("settles pending writes if worker init fails after close() has started", async () => {
    const manualWorker = new ManualWorker();
    using workerSpy = spyOn(globalThis, "Worker");
    (workerSpy as unknown as { mockImplementation(implementation: () => Worker): void }).mockImplementation(
      () => manualWorker as unknown as Worker,
    );

    const writer = new LogWriter("unused.db");
    const runPromise = writer.run("INSERT INTO {{items}} ([[name]]) VALUES (?)", ["pending"]);
    const closePromise = writer.close();

    manualWorker.onerror?.call(
      manualWorker as unknown as Worker,
      new ErrorEvent("error", { message: "worker failed during shutdown" }),
    );
    manualWorker.dispatchEvent(new Event("close"));

    const [runErr] = await Promise.all([runPromise, closePromise]);
    expect(runErr).toBeInstanceOf(Error);
    expect(manualWorker.terminateCalls).toBe(1);
  });

  it("writes logs via the real background worker", async () => {
    const dir = mkdtempSync(join(tmpdir(), "pb-log-writer-real-"));
    const dbPath = join(dir, "logs.db");
    try {
      const setupDb = new Database(dbPath);
      setupDb.run("CREATE TABLE items (name TEXT)");
      setupDb.close();

      const writer = new LogWriter(dbPath);
      const err = await writer.run("INSERT INTO {{items}} ([[name]]) VALUES (?)", ["from-worker"]);
      expect(err).toBeNull();
      await writer.close();

      const verifyDb = new Database(dbPath);
      const rows = verifyDb.query("SELECT name FROM items").all() as Array<{ name: string }>;
      verifyDb.close();
      expect(rows).toEqual([{ name: "from-worker" }]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

class FakeWorker extends EventTarget {
  onerror: ((this: Worker, ev: ErrorEvent) => unknown) | null = null;
  onmessage: ((this: Worker, ev: MessageEvent) => unknown) | null = null;
  terminateCalls = 0;

  postMessage(message: { type?: string }): void {
    const data = message.type === "init" ? { id: -1, ok: true } : { id: 0 };
    queueMicrotask(() => {
      this.onmessage?.call(this as unknown as Worker, new MessageEvent("message", { data }));
    });
  }

  terminate(): void {
    this.terminateCalls += 1;
  }
}

class FailingWorker extends EventTarget {
  onerror: ((this: Worker, ev: ErrorEvent) => unknown) | null = null;
  onmessage: ((this: Worker, ev: MessageEvent) => unknown) | null = null;

  postMessage(): void {
    queueMicrotask(() => {
      this.onerror?.call(this as unknown as Worker, new ErrorEvent("error", { message: "worker load failed" }));
    });
  }

  terminate(): void {}
}

class ManualWorker extends EventTarget {
  onerror: ((this: Worker, ev: ErrorEvent) => unknown) | null = null;
  onmessage: ((this: Worker, ev: MessageEvent) => unknown) | null = null;
  terminateCalls = 0;

  postMessage(): void {}

  terminate(): void {
    this.terminateCalls += 1;
  }
}
