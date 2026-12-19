// PocketBun-only: dedicated worker for synchronous JSVM `$http.send` and `$filesystem.fileFromURL`
// requests so standalone AOT binaries never re-enter the application via `process.execPath -e`.

import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";

type SyncFetchWorkerRequest = {
  signal: Int32Array;
  url: string;
  method: string;
  headers: Record<string, string>;
  timeoutSeconds: number;
  hasBody: boolean;
  bodyPath: string;
  outputPath: string;
  responseBodyPath: string;
};

type SyncFetchWorkerGlobal = {
  onmessage: (event: { data: SyncFetchWorkerRequest }) => void;
};

const workerGlobal = globalThis as unknown as SyncFetchWorkerGlobal;

function publishResult(outputPath: string, result: unknown): void {
  const tempPath = `${outputPath}.tmp`;
  writeFileSync(tempPath, JSON.stringify(result));
  renameSync(tempPath, outputPath);
}

async function handleSyncFetchRequest(reqData: SyncFetchWorkerRequest): Promise<void> {
  try {
    const body = reqData.hasBody ? readFileSync(reqData.bodyPath) : undefined;
    const headers: Record<string, string> = { ...reqData.headers };

    const lowerHeaders: Record<string, string> = {};
    for (const [key, value] of Object.entries(headers)) {
      lowerHeaders[key.toLowerCase()] = value;
    }
    if (body && !("content-length" in lowerHeaders)) {
      headers["content-length"] = String(body.length);
    }

    const url = new URL(reqData.url);
    const requestFn = url.protocol === "https:" ? httpsRequest : httpRequest;
    const timeout = Math.max(1, Number.isFinite(reqData.timeoutSeconds) ? reqData.timeoutSeconds : 120);

    const payload = await new Promise<{
      status: number;
      headers: Array<[string, string]>;
      setCookie: string | null;
      hasBody: boolean;
    }>((resolvePromise, rejectPromise) => {
      const req = requestFn(url, { method: reqData.method, headers }, (res) => {
        const chunks: Buffer[] = [];
        let settled = false;
        const finishResolve = () => {
          if (settled) {
            return;
          }
          settled = true;
          const resBytes = Buffer.concat(chunks);
          const headerEntries: Array<[string, string]> = [];
          for (const [key, value] of Object.entries(res.headers)) {
            if (Array.isArray(value)) {
              for (const item of value) {
                headerEntries.push([key, String(item)]);
              }
              continue;
            }
            if (value != null) {
              headerEntries.push([key, String(value)]);
            }
          }
          const setCookieHeader = res.headers["set-cookie"];
          const setCookie = Array.isArray(setCookieHeader) ? setCookieHeader.join("\n") : (setCookieHeader ?? null);
          if (resBytes.length > 0) {
            writeFileSync(reqData.responseBodyPath, resBytes);
          }
          resolvePromise({
            status: res.statusCode ?? 0,
            headers: headerEntries,
            setCookie,
            hasBody: resBytes.length > 0,
          });
        };
        const finishReject = (err: Error) => {
          if (settled) {
            return;
          }
          settled = true;
          rejectPromise(err);
        };
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", finishResolve);
        res.on("close", finishResolve);
        res.on("error", finishReject);
        res.on("aborted", () => finishReject(new Error("response aborted")));
      });

      req.setTimeout(timeout * 1000, () => {
        req.destroy(new Error("timeout"));
      });
      req.on("error", rejectPromise);

      if (body) {
        req.write(body);
      }
      req.end();
    });

    publishResult(reqData.outputPath, { response: payload });
  } catch (err) {
    try {
      publishResult(reqData.outputPath, { error: String(err) });
    } catch {
      // ignore write failures if temp directory was already cleaned up after timeout
    }
  } finally {
    Atomics.store(reqData.signal, 0, 1);
    Atomics.notify(reqData.signal, 0);
  }
}

workerGlobal.onmessage = (event) => {
  void handleSyncFetchRequest(event.data);
};
