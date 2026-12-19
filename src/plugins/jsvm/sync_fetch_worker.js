// PocketBun-only: dedicated worker for synchronous JSVM `$http.send` and `$filesystem.fileFromURL`
// requests so standalone AOT binaries never re-enter the application via `process.execPath -e`.
// Kept as plain JS so `binds.ts` can also import its source text for single-file rebundled JIT builds.

import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";

const SyncFetchSignalAccepted = 1;
const SyncFetchSignalDone = 2;

function publishResult(outputPath, result) {
  const tempPath = `${outputPath}.tmp`;
  writeFileSync(tempPath, JSON.stringify(result));
  renameSync(tempPath, outputPath);
}

async function handleSyncFetchRequest(reqData) {
  try {
    const body = reqData.hasBody ? readFileSync(reqData.bodyPath) : undefined;
    const headers = { ...reqData.headers };
    const lowerHeaders = {};
    for (const [key, value] of Object.entries(headers)) {
      lowerHeaders[key.toLowerCase()] = value;
    }
    if (body && !("content-length" in lowerHeaders)) {
      headers["content-length"] = String(body.length);
    }

    const url = new URL(reqData.url);
    const requestFn = url.protocol === "https:" ? httpsRequest : httpRequest;
    const timeout = Math.max(1, Number.isFinite(reqData.timeoutSeconds) ? reqData.timeoutSeconds : 120);

    const {
      status,
      headers: responseHeaders,
      setCookie,
      resBytes,
    } = await new Promise((resolvePromise, rejectPromise) => {
      const req = requestFn(url, { method: reqData.method, headers }, (res) => {
        const chunks = [];
        let settled = false;
        const finishResolve = () => {
          if (settled) {
            return;
          }
          settled = true;
          const resBytes = Buffer.concat(chunks);
          const headerEntries = [];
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
          resolvePromise({
            status: res.statusCode ?? 0,
            headers: headerEntries,
            setCookie,
            resBytes,
          });
        };
        const finishReject = (err) => {
          if (settled) {
            return;
          }
          settled = true;
          rejectPromise(err);
        };
        res.on("data", (chunk) => chunks.push(chunk));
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

    if (resBytes.length > 0) {
      writeFileSync(reqData.responseBodyPath, resBytes);
    }
    publishResult(reqData.outputPath, {
      response: {
        status,
        headers: responseHeaders,
        setCookie,
        hasBody: resBytes.length > 0,
      },
    });
  } catch (err) {
    try {
      publishResult(reqData.outputPath, { error: String(err) });
    } catch {
      // ignore write failures if temp directory was already cleaned up after timeout
    }
  } finally {
    Atomics.store(reqData.signal, 0, SyncFetchSignalDone);
    Atomics.notify(reqData.signal, 0);
  }
}

globalThis.onmessage = (event) => {
  Atomics.store(event.data.signal, 0, SyncFetchSignalAccepted);
  Atomics.notify(event.data.signal, 0);
  void handleSyncFetchRequest(event.data);
};
