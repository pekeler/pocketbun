// Ported from pocketbase/apis/middlewares_body_limit_test.go.

import { describe, expect, it } from "bun:test";
import { RequestEvent } from "../core/event_request.ts";
import { newTestApp } from "../tests/app.ts";
import { Router } from "../tools/router/router.ts";
import {
  applyBodyLimit,
  BodyLimit,
  DefaultBodyLimitMiddlewarePriority,
  DefaultMaxBodySize,
  markServerFramedRequest,
} from "./middlewares_body_limit.ts";
import { buildServeHandler, serve, serveAsync } from "./serve.ts";

const scenarios = [
  { url: "/a", size: 21, expectedStatus: 200 },
  { url: "/a", size: DefaultMaxBodySize + 1, expectedStatus: 413 },
  { url: "/b", size: 20, expectedStatus: 200 },
  { url: "/b", size: 21, expectedStatus: 413 },
];

describe("middlewares body limit", () => {
  it("applies limits", async () => {
    const { app, cleanup } = await newTestApp();
    try {
      const router = new Router<RequestEvent>();
      router.Bind(BodyLimit(DefaultMaxBodySize));
      router.post("/a", (event) => event.String(200, "a"));
      router.post("/b", (event) => event.String(200, "b")).Bind(BodyLimit(20));

      const handler = router.buildHandler(({ request, params, remoteAddress, pattern }) => {
        return new RequestEvent({ app, request, params, remoteAddress, pattern });
      });

      for (const scenario of scenarios) {
        const response = await handler(
          new Request(`http://localhost${scenario.url}`, {
            method: "POST",
            body: new Uint8Array(scenario.size),
          }),
        );

        expect(response.status).toBe(scenario.expectedStatus);
      }
    } finally {
      await cleanup();
    }
  });
});

it("stops pulling oversized streams and preserves exact-limit rereads", async () => {
  const { app, cleanup } = await newTestApp();
  try {
    let pulls = 0;
    let cancelled = false;
    const stream = new ReadableStream<Uint8Array>(
      {
        pull(controller) {
          pulls++;
          controller.enqueue(new Uint8Array(21));
        },
        cancel() {
          cancelled = true;
        },
      },
      { highWaterMark: 0 },
    );
    const event = new RequestEvent({ app, request: new Request("http://localhost/", { method: "POST", body: stream }) });
    expect((await applyBodyLimit(event, 20))?.status).toBe(413);
    expect(pulls).toBe(1);
    expect(cancelled).toBe(true);
    for (const knownLength of [false, true]) {
      for (const size of [20, 21]) {
        const body = '"' + "a".repeat(size - 2) + '"';
        const event = new RequestEvent({
          app,
          request: new Request("http://localhost/", {
            method: "POST",
            body,
            headers: { "content-type": "application/json", ...(knownLength ? { "content-length": String(size) } : {}) },
          }),
        });
        const response = await applyBodyLimit(event, 20);
        if (size > 20) {
          expect(response?.status).toBe(413);
          continue;
        }
        expect(response).toBeNull();
        expect(await event.request.text()).toBe(body);
      }
    }
    const reread = new RequestEvent({
      app,
      request: new Request("http://localhost/", {
        method: "POST",
        body: '{"a":1}',
        headers: { "content-type": "application/json" },
      }),
    });
    expect(await applyBodyLimit(reread, 7)).toBeNull();
    const first = {};
    const second = {};
    await reread.BindBody(first);
    await reread.BindBody(second);
    expect(first).toEqual({ a: 1 });
    expect(second).toEqual(first);
  } finally {
    await cleanup();
  }
});

it("enforces body limits on replaced programmatic requests, exact-limit streams, and chunked bodies", async () => {
  const { app, cleanup } = await newTestApp();
  try {
    app.OnServe().BindFunc((e) => {
      e.Router.post("/small", async (event) => event.String(200, await event.request.text())).Bind(BodyLimit(5));
      return e.Next();
    });
    const handler = buildServeHandler(app);

    // A replaced Request keeping stale Content-Length must still be rejected with 413.
    const original = new Request("http://localhost/small", {
      method: "POST",
      headers: { "content-length": "5" },
      body: "hello",
    });
    markServerFramedRequest(original);
    const replaced = new Request(original, { body: "hello, world" });
    const replacedRes = await handler(replaced);
    expect(replacedRes.status).toBe(413);

    // Exact-limit streaming body without Content-Length succeeds and preserves body bytes.
    const exactStream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode("he"));
        controller.enqueue(new TextEncoder().encode("llo"));
        controller.close();
      },
    });
    const exactRes = await handler(new Request("http://localhost/small", { method: "POST", body: exactStream }));
    expect(exactRes.status).toBe(200);
    expect(await exactRes.text()).toBe("hello");

    // Server-framed requests with valid Content-Length <= limit skip eager buffering.
    let pulls = 0;
    const framedStream = new ReadableStream<Uint8Array>(
      {
        pull(controller) {
          pulls++;
          controller.enqueue(new TextEncoder().encode("hello"));
          controller.close();
        },
      },
      { highWaterMark: 0 },
    );
    const framedReq = new Request("http://localhost/", {
      method: "POST",
      body: framedStream,
      headers: { "content-length": "5" },
    });
    markServerFramedRequest(framedReq);
    const framedEvent = new RequestEvent({ app, request: framedReq });
    expect(await applyBodyLimit(framedEvent, 20)).toBeNull();
    expect(pulls).toBe(0);
    expect(await framedEvent.request.text()).toBe("hello");
    expect(pulls).toBe(1);

    // Transfer-Encoding takes precedence over Content-Length even on server-framed requests.
    let chunkedPulls = 0;
    let chunkedCancelled = false;
    const chunkedStream = new ReadableStream<Uint8Array>(
      {
        pull(controller) {
          chunkedPulls++;
          controller.enqueue(new Uint8Array(21));
        },
        cancel() {
          chunkedCancelled = true;
        },
      },
      { highWaterMark: 0 },
    );
    const chunkedReq = new Request("http://localhost/", {
      method: "POST",
      body: chunkedStream,
      headers: { "content-length": "5", "transfer-encoding": "chunked" },
    });
    markServerFramedRequest(chunkedReq);
    const chunkedEvent = new RequestEvent({ app, request: chunkedReq });
    expect((await applyBodyLimit(chunkedEvent, 20))?.status).toBe(413);
    expect(chunkedPulls).toBe(1);
    expect(chunkedCancelled).toBe(true);
  } finally {
    await cleanup();
  }
});

describe("BodyLimit on real serve() and serveAsync() servers", () => {
  for (const mode of ["serve", "serveAsync"] as const) {
    it(`rejects synthetic server.fetch() and middleware-spoofed Content-Length on ${mode}`, async () => {
      const { app, cleanup } = await newTestApp();
      let server: ReturnType<typeof Bun.serve> | null = null;
      try {
        app.OnServe().BindFunc((e) => {
          e.Router.Bind({
            Id: "testSpoofContentLength",
            Priority: DefaultBodyLimitMiddlewarePriority - 1,
            Func: (event) => {
              if (event.request.headers.get("x-spoof-content-length")) {
                event.request.headers.set("content-length", "5");
              }
              return event.Next();
            },
          });
          e.Router.post("/small", async (event) => event.String(200, await event.request.text())).Bind(BodyLimit(5));
          return e.Next();
        });

        server =
          mode === "serve"
            ? serve(app, { httpAddr: "127.0.0.1:0", showStartBanner: false })
            : await serveAsync(app, { httpAddr: "127.0.0.1:0", showStartBanner: false });

        // 1. In-process synthetic server.fetch() has no wire framing and must verify actual body bytes.
        const original = new Request(`http://127.0.0.1:${server.port}/small`, {
          method: "POST",
          headers: { "content-length": "5" },
          body: "hello",
        });
        const replaced = new Request(original, { body: "hello, world" });
        const syntheticRes = await server.fetch(replaced);
        expect(syntheticRes.status).toBe(413);

        // 2. Real 12-byte HTTP POST must still be rejected even if pre-middleware lowers Content-Length to 5.
        const spoofedRes = await fetch(`http://127.0.0.1:${server.port}/small`, {
          method: "POST",
          headers: { "x-spoof-content-length": "1" },
          body: "hello, world",
        });
        expect(spoofedRes.status).toBe(413);

        // 3. Real 5-byte HTTP POST within the limit succeeds.
        const validRes = await fetch(`http://127.0.0.1:${server.port}/small`, {
          method: "POST",
          body: "hello",
        });
        expect(validRes.status).toBe(200);
        expect(await validRes.text()).toBe("hello");
      } finally {
        if (server) {
          await server.stop(true);
        }
        await cleanup();
      }
    });
  }
});
