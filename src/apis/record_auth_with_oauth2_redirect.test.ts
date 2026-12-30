// Ported from pocketbase/apis/record_auth_with_oauth2_redirect_test.go

import { describe, expect, it } from "bun:test";
import { setTimeout as delay } from "node:timers/promises";
import { type ApiScenario, runApiScenario } from "../tests/api.ts";
import { newTestApp, type TestApp } from "../tests/app.ts";
import type { Client } from "../tools/subscriptions/client.ts";
import { DefaultClient } from "../tools/subscriptions/client.ts";
import type { Message } from "../tools/subscriptions/message.ts";
import { RealtimeClientIPKey } from "./realtime.ts";
import { deliverClusterOAuth2RedirectLocally } from "./record_auth_with_oauth2_redirect.ts";

type ClientStubs = {
  c1: Client;
  c2: Client;
  c3: Client;
  c4: Client;
  c5: Client;
};
type ExpectedMessages = Record<string, string[]>;

const oauth2Topic = "@oauth2";

const clientStubs: ClientStubs[] = [];

for (let i = 0; i < 13; i += 1) {
  const c1 = new DefaultClient();

  const c2 = new DefaultClient();
  c2.Subscribe(oauth2Topic);

  const c3 = new DefaultClient();
  c3.Subscribe("test1", oauth2Topic);

  const c4 = new DefaultClient();
  c4.Subscribe("test1", "test2");

  const c5 = new DefaultClient();
  c5.Subscribe(oauth2Topic);
  c5.Discard();

  clientStubs.push({
    c1,
    c2,
    c3,
    c4,
    c5,
  });
}

const mustStub = (index: number): ClientStubs => {
  const item = clientStubs[index];
  if (!item) {
    throw new Error(`Missing client stub ${index}`);
  }
  return item;
};

const stub0 = mustStub(0);
const stub1 = mustStub(1);
const stub2 = mustStub(2);
const stub3 = mustStub(3);
const stub4 = mustStub(4);
const stub5 = mustStub(5);
const stub6 = mustStub(6);
const stub7 = mustStub(7);
const stub8 = mustStub(8);
const stub9 = mustStub(9);
const stub10 = mustStub(10);
const stub11 = mustStub(11);

const checkFailureRedirect = (res: Response) => {
  expect(res.status).toBe(400);
};
const checkSuccessRedirect = (res: Response) => {
  expect(res.status).toBe(200);
};

const checkClientMessages = (clientId: string, msg: Message, expectedMessages: ExpectedMessages, errors: string[]) => {
  const expected = expectedMessages[clientId] ?? [];
  if (expected.length === 0) {
    errors.push(`Unexpected client ${JSON.stringify(clientId)} message: ${msg.Name}`);
    return;
  }

  if (msg.Name !== oauth2Topic) {
    errors.push(`Expected ${oauth2Topic} msg.Name, got ${JSON.stringify(msg.Name)}`);
    return;
  }

  const text = new TextDecoder().decode(msg.Data);
  for (const snippet of expected) {
    if (!text.includes(snippet)) {
      errors.push(`Failed to find ${JSON.stringify(snippet)} in ${text}`);
      return;
    }
  }
};

const watchClients = async (clients: ClientStubs, expectedMessages: ExpectedMessages, errors: string[], stop: () => void) => {
  const watchers = Object.entries(clients).map(async ([clientId, client]) => {
    for await (const msg of client.Channel()) {
      checkClientMessages(clientId, msg, expectedMessages, errors);
    }
  });

  await delay(100);
  stop();
  await Promise.all(watchers);
};

const beforeTestFunc = (clients: ClientStubs, expectedMessages: ExpectedMessages) => async (app: TestApp) => {
  for (const client of Object.values(clients)) {
    app.SubscriptionsBroker().Register(client);
  }

  const errors: string[] = [];
  const stop = () => {
    for (const client of Object.values(clients)) {
      client.Discard();
    }
  };

  const watcher = watchClients(clients, expectedMessages, errors, stop);

  app.store().set("oauth2RedirectErrors", errors);
  app.store().set("oauth2RedirectWatcher", watcher);
  app.store().set("oauth2RedirectStop", stop);
};

const afterTestFunc = async (app: TestApp) => {
  const stop = app.store().get("oauth2RedirectStop") as (() => void) | undefined;
  if (stop) {
    stop();
  }

  const watcher = app.store().get("oauth2RedirectWatcher") as Promise<void> | undefined;
  if (watcher) {
    await watcher;
  }

  const errors = app.store().get("oauth2RedirectErrors") as string[] | undefined;
  if (errors && errors.length > 0) {
    throw new Error(errors.join("\n"));
  }
};

const scenarios: ApiScenario[] = [
  {
    name: "no state query param",
    method: "GET",
    url: "/api/oauth2-redirect?code=123",
    beforeTest: beforeTestFunc(stub0, {}),
    expectedStatus: 400,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkFailureRedirect(res);
    },
  },
  {
    name: "invalid or missing client",
    method: "GET",
    url: "/api/oauth2-redirect?code=123&state=missing",
    beforeTest: beforeTestFunc(stub1, {}),
    expectedStatus: 400,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkFailureRedirect(res);
    },
  },
  {
    name: "no code query param",
    method: "GET",
    url: `/api/oauth2-redirect?state=${stub2.c3.Id()}`,
    beforeTest: beforeTestFunc(stub2, {
      c3: [`"state":"${stub2.c3.Id()}"`, `"code":""`],
    }),
    expectedStatus: 400,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkFailureRedirect(res);
      if (stub2.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
    },
  },
  {
    name: "error query param",
    method: "GET",
    url: `/api/oauth2-redirect?error=example&code=123&state=${stub3.c3.Id()}`,
    beforeTest: beforeTestFunc(stub3, {
      c3: [`"state":"${stub3.c3.Id()}"`, `"code":"123"`, `"error":"example"`],
    }),
    expectedStatus: 400,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkFailureRedirect(res);
      if (stub3.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
    },
  },
  {
    name: "discarded client with @oauth2 subscription",
    method: "GET",
    url: `/api/oauth2-redirect?code=123&state=${stub4.c5.Id()}`,
    beforeTest: beforeTestFunc(stub4, {}),
    expectedStatus: 400,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkFailureRedirect(res);
    },
  },
  {
    name: "client without @oauth2 subscription",
    method: "GET",
    url: `/api/oauth2-redirect?code=123&state=${stub4.c4.Id()}`,
    beforeTest: beforeTestFunc(stub5, {}),
    expectedStatus: 400,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkFailureRedirect(res);
    },
  },
  {
    name: "client with @oauth2 subscription",
    method: "GET",
    url: `/api/oauth2-redirect?code=123&state=${stub6.c3.Id()}`,
    beforeTest: beforeTestFunc(stub6, {
      c3: [`"state":"${stub6.c3.Id()}"`, `"code":"123"`],
    }),
    expectedStatus: 200,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkSuccessRedirect(res);
      if (stub6.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
    },
  },
  {
    name: "client with @oauth2 subscription (POST form)",
    method: "POST",
    url: "/api/oauth2-redirect",
    body: new URLSearchParams({
      code: "123",
      state: stub7.c3.Id(),
    }).toString(),
    headers: { "content-type": "application/x-www-form-urlencoded" },
    beforeTest: beforeTestFunc(stub7, {
      c3: [`"state":"${stub7.c3.Id()}"`, `"code":"123"`],
    }),
    expectedStatus: 200,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkSuccessRedirect(res);
      if (stub7.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
    },
  },
  {
    name: "client with @oauth2 subscription (POST json ignores user)",
    method: "POST",
    url: "/api/oauth2-redirect",
    body: JSON.stringify({
      code: "jsoncode",
      state: stub10.c3.Id(),
      user: JSON.stringify({
        name: {
          firstName: "aaa",
          lastName: "bbb",
        },
      }),
    }),
    headers: { "content-type": "application/json" },
    beforeTest: beforeTestFunc(stub10, {
      c3: [`"state":"${stub10.c3.Id()}"`, `"code":"jsoncode"`],
    }),
    expectedStatus: 200,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkSuccessRedirect(res);
      if (stub10.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
      const storedName = app.store().get("@redirect_name_jsoncode");
      if (storedName != null) {
        throw new Error(`Didn't expect stored name, got ${JSON.stringify(storedName)}`);
      }
    },
  },
  {
    name: "client with different IP",
    method: "GET",
    url: `/api/oauth2-redirect?code=123&state=${stub11.c3.Id()}`,
    headers: { "x-test-ip": "127.0.0.2" },
    beforeTest: async (app) => {
      app.settings().trustedProxy.headers = ["x-test-ip"];
      stub11.c3.Set(RealtimeClientIPKey, "127.0.0.1");
      await beforeTestFunc(stub11, {})(app);
    },
    expectedStatus: 200,
    expectedContent: ["<!DOCTYPE html>", "Confirm authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      expect(res.status).toBe(200);
      if (!stub11.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to remain pending");
      }
    },
  },
  {
    name: "apple user's name json (nameKey error)",
    method: "POST",
    url: "/api/oauth2-redirect",
    body: new URLSearchParams({
      code: "a".repeat(986),
      state: stub8.c3.Id(),
      user: JSON.stringify({
        name: {
          firstName: "aaa",
          lastName: "b".repeat(200),
        },
      }),
    }).toString(),
    headers: { "content-type": "application/x-www-form-urlencoded" },
    beforeTest: beforeTestFunc(stub8, {
      c3: [`"state":"${stub8.c3.Id()}"`, `"code":"${"a".repeat(986)}"`],
    }),
    expectedStatus: 200,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkSuccessRedirect(res);
      if (stub8.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
      const storedName = app.store().get(`@redirect_name_${"a".repeat(986)}`);
      if (storedName != null) {
        throw new Error(`Didn't expect stored name, got ${JSON.stringify(storedName)}`);
      }
    },
  },
  {
    name: "apple user's name json",
    method: "POST",
    url: "/api/oauth2-redirect",
    body: new URLSearchParams({
      code: "a".repeat(985),
      state: stub9.c3.Id(),
      user: JSON.stringify({
        name: {
          firstName: "aaa",
          lastName: "b".repeat(200),
        },
      }),
    }).toString(),
    headers: { "content-type": "application/x-www-form-urlencoded" },
    beforeTest: beforeTestFunc(stub9, {
      c3: [`"state":"${stub9.c3.Id()}"`, `"code":"${"a".repeat(985)}"`],
    }),
    expectedStatus: 200,
    expectedContent: ["<!DOCTYPE html>", "Authentication"],
    expectedEvents: { "*": 0 },
    afterTest: async (app, res) => {
      await afterTestFunc(app);
      checkSuccessRedirect(res);
      if (stub9.c3.HasSubscription(oauth2Topic)) {
        throw new Error("Expected oauth2 subscription to be removed");
      }
      const storedName = app.store().get(`@redirect_name_${"a".repeat(985)}`);
      const expectedName = `aaa ${"b".repeat(146)}`;
      if (storedName !== expectedName) {
        throw new Error(`Expected stored name ${JSON.stringify(expectedName)} got ${JSON.stringify(storedName)}`);
      }
    },
  },
];

describe("record auth with oauth2 redirect", () => {
  for (const scenario of scenarios) {
    const name = scenario.name ?? `${scenario.method}:${scenario.url}`;
    it.serial(name, async () => {
      await runApiScenario(scenario);
    });
  }
});

// Ported confirmation cases also exercise PocketBun's owning-worker delivery path.
for (const outcome of ["confirm", "cancel", "invalid", "limited"] as const) {
  it(`cluster OAuth2 confirmation: ${outcome}`, async () => {
    const { app, cleanup } = await newTestApp();
    const client = new DefaultClient();
    try {
      client.Subscribe(oauth2Topic);
      client.Set(RealtimeClientIPKey, "127.0.0.1");
      app.SubscriptionsBroker().Register(client);
      const data = { State: client.Id(), Code: "test-code", Error: "", AppleUser: "" };
      const operation = {
        kind: "oauth2.deliver" as const,
        clientId: client.Id(),
        requestIP: "127.0.0.2",
        data: JSON.stringify({ data }),
        mode: "deliver" as const,
      };
      expect(deliverClusterOAuth2RedirectLocally(app, { ...operation, mode: "probe" })).toBe("present");
      const pending = JSON.parse(deliverClusterOAuth2RedirectLocally(app, operation));
      expect(pending.status).toBe(200);
      expect(pending.html).toContain("Confirm authentication");
      expect(client.HasSubscription(oauth2Topic)).toBe(true);
      const key = /name="key" value="([^"]+)"/.exec(pending.html)?.[1];
      expect(key?.length).toBe(50);
      const message = client.Channel()[Symbol.asyncIterator]().next();
      const result = JSON.parse(
        deliverClusterOAuth2RedirectLocally(app, {
          ...operation,
          data: JSON.stringify({
            data: { ...data, Code: "" },
            key: outcome === "cancel" ? "" : outcome === "invalid" ? "wrong" : key,
            limited: outcome === "limited",
          }),
        }),
      );
      expect(result.status).toBe(outcome === "confirm" ? 200 : 400);
      const delivered = await message;
      const payload = JSON.parse(new TextDecoder().decode(delivered.value!.Data));
      expect(payload.code).toBe(outcome === "confirm" ? "test-code" : "");
      expect(payload.error ?? "").toBe(
        {
          confirm: "",
          cancel: "Cancelled authentication.",
          invalid: "Missing or invalid OAuth2 client data.",
          limited: "Too many attempts, please try again later.",
        }[outcome],
      );
      expect(client.HasSubscription(oauth2Topic)).toBe(false);
    } finally {
      client.Discard();
      await cleanup();
    }
  });
}

it("OAuth2 HTTP confirmation delivers only after consent and rejects replay", async () => {
  const { buildServeHandler } = await import("./serve.ts");
  const { app, cleanup } = await newTestApp();
  const client = new DefaultClient();
  try {
    app.settings().trustedProxy.headers = ["x-test-ip"];
    client.Subscribe(oauth2Topic);
    client.Set(RealtimeClientIPKey, "127.0.0.1");
    app.SubscriptionsBroker().Register(client);
    const handler = buildServeHandler(app);
    const redirect = await handler(
      new Request(`http://localhost/api/oauth2-redirect?state=${client.Id()}&code=secret`, {
        headers: { "x-test-ip": "127.0.0.2" },
      }),
    );
    expect(redirect.status).toBe(200);
    const html = await redirect.text();
    expect(html).toContain("127.0.0.1");
    expect(html).toContain("127.0.0.2");
    expect(html).not.toContain("secret");
    const key = /name="key" value="([^"]+)"/.exec(html)?.[1];
    expect(key).toBeTruthy();
    const message = client.Channel()[Symbol.asyncIterator]().next();
    const makeRequest = () =>
      new Request("http://localhost/api/oauth2-redirect/confirm", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded", "x-test-ip": "127.0.0.2" },
        body: new URLSearchParams({ state: client.Id(), key: key! }),
      });
    const confirmed = await handler(makeRequest());
    expect(confirmed.status).toBe(200);
    expect(await confirmed.text()).toContain("Authentication completed");
    expect(new TextDecoder().decode((await message).value!.Data)).toContain('"code":"secret"');
    expect((await handler(makeRequest())).status).toBe(400);
  } finally {
    client.Discard();
    await cleanup();
  }
});

it("invalid OAuth2 requests preserve clients and do not allocate temporary state", async () => {
  const { buildServeHandler } = await import("./serve.ts");
  const { app, cleanup } = await newTestApp();
  const client = new DefaultClient();
  try {
    client.Subscribe(oauth2Topic);
    app.SubscriptionsBroker().Register(client);
    const handler = buildServeHandler(app);
    const post = (path: string, data: unknown) =>
      handler(
        new Request("http://localhost/api/" + path, {
          method: "POST",
          headers: { "content-type": "application/json", "x-real-ip": "127.0.0.1" },
          body: JSON.stringify(data),
        }),
      );
    expect((await post("oauth2-redirect", { state: client.Id(), code: 123 })).status).toBe(400);
    expect(client.HasSubscription(oauth2Topic)).toBe(true);
    const before = app.store().get("__pbRateLimiters__");
    expect((await post("oauth2-redirect/confirm", { state: "missing", key: "wrong" })).status).toBe(400);
    expect(app.store().get("__pbRateLimiters__")).toBe(before);
    const apple = await handler(
      new Request("http://localhost/api/oauth2-redirect", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          state: "missing",
          code: "attacker-code",
          user: JSON.stringify({ name: { firstName: "Spoof" } }),
        }),
      }),
    );
    expect(apple.status).toBe(400);
    expect(app.store().get("@redirect_name_attacker-code")).toBeUndefined();
  } finally {
    client.Discard();
    await cleanup();
  }
});

it("OAuth2 system pages find packaged CSS outside the repository working directory", async () => {
  const { tmpdir } = await import("node:os");
  const moduleUrl = new URL("./internal/systemui/systemui.ts", import.meta.url).href;
  const script = `import { RenderOAuth2RedirectSuccess } from ${JSON.stringify(moduleUrl)}; console.log(RenderOAuth2RedirectSuccess({ PageTitle: "Authentication completed" }));`;
  const child = Bun.spawn([process.execPath, "-e", script], { cwd: tmpdir(), stdout: "pipe", stderr: "pipe" });
  const html = await new Response(child.stdout).text();
  const errors = await new Response(child.stderr).text();
  expect(await child.exited).toBe(0);
  expect(errors).toBe("");
  expect(html).toMatch(/href="\/_\/assets\/index[^"]+\.css"/);
});

it("OAuth2 confirmation enforces its per-client attempt limit", async () => {
  const { buildServeHandler } = await import("./serve.ts");
  const { app, cleanup } = await newTestApp();
  const client = new DefaultClient();
  try {
    app.settings().trustedProxy.headers = ["x-test-ip"];
    app.SubscriptionsBroker().Register(client);
    client.Set("confirmation", { State: client.Id(), Code: "code", Error: "", AppleUser: "" });
    const handler = buildServeHandler(app);
    for (let attempt = 1; attempt <= 4; attempt++) {
      client.Subscribe(oauth2Topic);
      const message = client.Channel()[Symbol.asyncIterator]().next();
      const response = await handler(
        new Request("http://localhost/api/oauth2-redirect/confirm", {
          method: "POST",
          headers: { "content-type": "application/json", "x-test-ip": "127.0.0.2" },
          body: JSON.stringify({ state: client.Id(), key: attempt === 1 ? null : "confirmation" }),
        }),
      );
      expect(response.status).toBe(attempt === 1 || attempt === 4 ? 400 : 200);
      const data = JSON.parse(new TextDecoder().decode((await message).value!.Data));
      expect(data.error ?? "").toBe(
        attempt === 1 ? "Cancelled authentication." : attempt === 4 ? "Too many attempts, please try again later." : "",
      );
    }
  } finally {
    client.Discard();
    await cleanup();
  }
});

it("checks Sec-Fetch-Site on each OAuth2 subscription before redirecting", async () => {
  const { buildServeHandler } = await import("./serve.ts");
  const { app, cleanup } = await newTestApp();
  const client = new DefaultClient();
  try {
    app.SubscriptionsBroker().Register(client);
    const handler = buildServeHandler(app);
    for (const site of ["none", "same-origin", "cross-site", "same-site", "none", "", "cross-site"]) {
      const headers = new Headers({ "content-type": "application/json" });
      if (site) headers.set("sec-fetch-site", site);
      const response = await handler(
        new Request("http://localhost/api/realtime", {
          method: "POST",
          headers,
          body: JSON.stringify({ clientId: client.Id(), subscriptions: [oauth2Topic] }),
        }),
      );
      expect(response.status).toBe(204);
      expect(!!client.Get("@oauth2RequireConfirmation")).toBe(site === "none" || site === "cross-site");
    }
    const redirect = await handler(new Request(`http://localhost/api/oauth2-redirect?state=${client.Id()}&code=secret`));
    const html = await redirect.text();
    expect(html).toContain("The host that initiated the authentication differs");
    expect(html).not.toContain("secret");
    expect(client.HasSubscription(oauth2Topic)).toBe(true);
  } finally {
    client.Discard();
    await cleanup();
  }
});
