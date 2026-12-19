// PocketBun-only: log writer helper that offloads log DB writes to a worker.

import { Database, type SQLQueryBindings } from "bun:sqlite";
import { applyDefaultDbPragmas } from "../dbx/connect_pragmas.ts";
import { rewriteDbxIdentifiers } from "../dbx/identifiers.ts";

type LogValue = string | number | boolean | bigint | null | undefined | Uint8Array;

type WorkerResponse = {
  id: number;
  ok?: boolean;
};

type WorkerRequest =
  | { type: "init"; dbPath: string }
  | { type: "close" }
  | {
      type: "run";
      sql: string;
      valuesLength: number;
      [key: `values${number}`]: LogValue | undefined;
    };

const WorkerCloseTimeoutMs = 1000;

export class LogWriter {
  #worker: Worker | null = null;
  #syncDb: Database | null = null;
  #closed = false;
  #ready = false;
  private workerClosedPromise: Promise<void> | null = null;

  constructor(dbPath: string) {
    // Use a static relative `.js` URL so Bun resolves `log_writer_worker.ts` from source,
    // locates `dist/log_writer_worker.js` from the split npm bundle, and statically bundles
    // the worker into `bun compile` AOT executables without falling back to main-thread SQLite.
    let worker: Worker | null = null;
    try {
      worker = new Worker(new URL("./log_writer_worker.js", import.meta.url), { type: "module" });
    } catch {
      worker = null;
    }

    if (worker) {
      this.#worker = worker;
      this.workerClosedPromise = new Promise<void>((resolveClosed) => {
        worker.addEventListener(
          "close",
          () => {
            if (this.#readyResolve) {
              this.#readyResolve();
              this.#readyResolve = null;
            }
            resolveClosed();
          },
          { once: true },
        );
      });
      worker.onmessage = (event) => {
        const data = event.data as WorkerResponse;
        if (data.id === -1 && this.#readyResolve) {
          this.#ready = Boolean(data.ok);
          this.#readyResolve();
          this.#readyResolve = null;
          return;
        }
        if (data.id === 0 && this.#closeResolve) {
          this.#closeResolve();
          this.#closeResolve = null;
        }
      };
      worker.onerror = (event) => {
        const error = event instanceof ErrorEvent ? (event.error ?? new Error(event.message)) : new Error("worker error");
        if (this.#readyResolve) {
          if (!this.#ready && !this.#closed) {
            // Worker script failed to boot (e.g., custom bundle without emitted worker file);
            // fall back to synchronous SQLite while the writer is still open.
            this.#worker = null;
            this.workerClosedPromise = null;
            this.#openSyncDb(dbPath);
          }
          this.#readyResolve();
          this.#readyResolve = null;
          if (this.#closeResolve) {
            this.#closeResolve();
            this.#closeResolve = null;
          }
          return;
        }
        console.error("Log writer worker error", error);
        if (this.#closeResolve) {
          this.#closeResolve();
          this.#closeResolve = null;
        }
      };

      this.#readyPromise = new Promise<void>((resolveReady) => {
        this.#readyResolve = resolveReady;
      });
      worker.postMessage({ type: "init", dbPath });
      return;
    }

    this.#openSyncDb(dbPath);
  }

  #openSyncDb(dbPath: string): void {
    try {
      this.#syncDb = new Database(dbPath);
      applyDefaultDbPragmas(this.#syncDb);
      this.#ready = true;
    } catch {
      this.#syncDb = null;
      this.#ready = false;
    }
  }

  async run(sql: string, values: unknown[]): Promise<Error | null> {
    if (this.#closed) {
      return new Error("log writer is closed");
    }
    if (!this.#ready && this.#readyPromise) {
      await this.#readyPromise;
    }
    if (this.#closed) {
      return new Error("log writer is closed");
    }
    if (this.#syncDb) {
      try {
        this.#syncDb.run(rewriteDbxIdentifiers(sql), values as SQLQueryBindings[]);
      } catch (error) {
        return error as Error;
      }
      return null;
    }
    if (!this.#ready || !this.#worker) {
      return null;
    }
    const payload: WorkerRequest = { type: "run", sql, valuesLength: values.length };
    // Flatten values into indexed fields to keep the worker message in Bun's fast-path
    // (plain object with primitive values) while still binding parameters on the worker.
    for (let i = 0; i < values.length; i += 1) {
      payload[`values${i}`] = values[i] as LogValue;
    }
    this.#worker.postMessage(payload);
    return null;
  }

  async close(): Promise<void> {
    if (this.#closed) {
      await this.#awaitWorkerCloseWithTimeout();
      return;
    }
    this.#closed = true;
    if (this.#syncDb) {
      this.#syncDb.close();
      this.#syncDb = null;
      return;
    }
    if (!this.#worker) {
      return;
    }
    if (!this.#closePromise) {
      this.#closePromise = new Promise<void>((resolveClose) => {
        this.#closeResolve = resolveClose;
      });
      try {
        this.#worker.postMessage({ type: "close" });
      } catch {
        if (this.#closeResolve) {
          this.#closeResolve();
          this.#closeResolve = null;
        }
      }
    }
    await this.#awaitWorkerCloseWithTimeout();
  }

  #closePromise: Promise<void> | null = null;
  #closeResolve: (() => void) | null = null;
  #readyPromise: Promise<void> | null = null;
  #readyResolve: (() => void) | null = null;

  async #awaitWorkerCloseWithTimeout(): Promise<void> {
    if (!this.#closePromise || !this.#worker) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const closeResult = await Promise.race([
      this.#closePromise.then(() => "closed" as const),
      new Promise<"timeout">((resolveTimeout) => {
        timeoutId = setTimeout(() => {
          resolveTimeout("timeout");
        }, WorkerCloseTimeoutMs);
      }),
    ]);

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    if (closeResult === "timeout" && this.#closeResolve) {
      this.#closeResolve();
      this.#closeResolve = null;
    }

    this.#worker.terminate();
    await this.workerClosedPromise;
    this.#worker = null;
    this.workerClosedPromise = null;
    this.#closePromise = null;
  }
}
