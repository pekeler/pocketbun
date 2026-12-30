// Ported from pocketbase/apis/record_auth_with_oauth2_redirect.go
import type { App } from "../core/app.ts";
import type { RequestEvent } from "../core/event_request.ts";
import { clusterEnabled } from "../internal/cluster/context.ts";
import { putExpiringValue } from "../internal/cluster/expiring.ts";
import type { CoordinatorDeliveryOperation } from "../internal/cluster/protocol.ts";
import { readRequestTextAndRebind } from "../internal/compat/request_body.ts";
import { randomString } from "../tools/security/random.ts";
import type { Client } from "../tools/subscriptions/client.ts";
import { Message } from "../tools/subscriptions/message.ts";
import {
  RenderOAuth2RedirectConfirm,
  RenderOAuth2RedirectFailure,
  RenderOAuth2RedirectSuccess,
} from "./internal/systemui/systemui.ts";
import { checkRateLimit } from "./middlewares_rate_limit.ts";
import { oauth2RequireConfirmationStoreKey, oauth2SubscriptionTopic, RealtimeClientIPKey } from "./realtime.ts";

const oauth2RedirectAppleNameStoreKeyPrefix = "@redirect_name_";
type OAuth2RedirectData = { State: string; Code: string; Error: string; AppleUser: string };
type RedirectOperation = { data: OAuth2RedirectData; key?: string; limited?: boolean };
type RedirectResult = { status: number; html: string };

function failure(): RedirectResult {
  return { status: 400, html: RenderOAuth2RedirectFailure({ PageTitle: "Authentication failed" }) };
}
function response(result: RedirectResult): Response {
  return new Response(result.html, { status: result.status, headers: { "Content-Type": "text/html; charset=UTF-8" } });
}

export async function oauth2SubscriptionRedirect(app: App, event: RequestEvent): Promise<Response> {
  const data = await readRedirectData(event);
  if (!data.State) {
    app.Logger().Warn("Missing OAuth2 state parameter", "userIP", event.realIP());
    return response(failure());
  }
  return routeRedirect(app, event, { data });
}

export async function oauth2RedirectConfirm(app: App, event: RequestEvent): Promise<Response> {
  let state = "",
    key = "";
  try {
    const bound = await readRequestTextAndRebind(event.request);
    event.request = bound.request;
    if (event.request.headers.get("content-type")?.includes("application/json")) {
      const data = JSON.parse(bound.text);
      if ((data.state != null && typeof data.state !== "string") || (data.key != null && typeof data.key !== "string"))
        throw new Error("invalid confirm data");
      state = data.state ?? "";
      key = data.key ?? "";
    } else {
      const data = new URLSearchParams(bound.text);
      state = data.get("state") ?? "";
      key = data.get("key") ?? "";
    }
  } catch (error) {
    app.Logger().Warn("Failed to read OAuth2 redirect confirm data", "error", error);
    return response(failure());
  }
  return routeRedirect(app, event, { data: { State: state, Code: "", Error: "", AppleUser: "" }, key });
}

async function routeRedirect(app: App, event: RequestEvent, operation: RedirectOperation): Promise<Response> {
  if (!operation.data.State) return response(failure());
  const clustered = clusterEnabled();
  const client = clustered ? null : findClient(app, operation.data.State);
  const worker = clustered ? await import("../internal/cluster/worker.ts") : null;
  if (worker) {
    const present = await worker.deliverClusterOAuth2Redirect(operation.data.State, event.realIP(), "{}", "probe");
    if (present !== "present") {
      app.Logger().Warn("Missing or invalid OAuth2 subscription client", "clientId", operation.data.State);
      return response(failure());
    }
  } else if (!client) {
    app.Logger().Warn("Missing or invalid OAuth2 subscription client", "clientId", operation.data.State);
    return response(failure());
  }

  // Validate ownership before allocating temporary state or a per-client rate limiter.
  const data = operation.data;
  // Temporary Apple name storage allows the later authWithOAuth2 call to retrieve it.
  if (data.AppleUser && !data.Error && data.Code) {
    const err = await parseAndStoreAppleRedirectName(app, oauth2RedirectAppleNameStoreKeyPrefix + data.Code, data.AppleUser);
    if (err) app.Logger().Warn("Failed to parse and load Apple Redirect name data", "error", err, "userIP", event.realIP());
  }

  if (operation.key !== undefined) {
    operation.limited = !!(await checkRateLimit(event, "@pb_oauth2_confirm_" + data.State, {
      label: "",
      maxRequests: 3,
      duration: 180,
    }));
  }
  if (worker) {
    const result = await worker.deliverClusterOAuth2Redirect(data.State, event.realIP(), JSON.stringify(operation));
    if (result.startsWith("{")) return response(JSON.parse(result) as RedirectResult);
    app.Logger().Warn("Missing or invalid OAuth2 subscription client", "clientId", data.State, "result", result);
    return response(failure());
  }
  return response(processRedirect(app, client!, event.realIP(), operation));
}

function findClient(app: App, state: string): Client | null {
  try {
    const client = app.SubscriptionsBroker().ClientById(state);
    if (client && !client.IsDiscarded() && client.HasSubscription(oauth2SubscriptionTopic)) return client;
  } catch {
    /* The same failure page covers missing and discarded clients. */
  }
  return null;
}

function processRedirect(app: App, client: Client, requestIP: string, operation: RedirectOperation): RedirectResult {
  let data = operation.data;
  if (operation.key !== undefined) {
    if (operation.limited) {
      data.Error = "Too many attempts, please try again later.";
      app.Logger().Warn("OAuth2 redirect confirm - internal rate limit reached", "clientId", data.State, "userIP", requestIP);
    } else if (!operation.key) {
      data.Error = "Cancelled authentication.";
    } else {
      const stored = client.Get(operation.key) as OAuth2RedirectData | undefined;
      if (stored && typeof stored.State === "string" && typeof stored.Code === "string") data = stored;
      else data.Error = "Missing or invalid OAuth2 client data.";
    }
  } else if (data.Code && !data.Error) {
    // Ask for manual confirmation to minimize XSRF attack vectors.
    const ip = client.Get(RealtimeClientIPKey);
    const connectionIP = typeof ip === "string" ? ip : "";
    if (client.Get(oauth2RequireConfirmationStoreKey) === true || (connectionIP && connectionIP !== requestIP)) {
      const key = randomString(50);
      client.Set(key, data);
      return {
        status: 200,
        html: RenderOAuth2RedirectConfirm({
          PageTitle: "Confirm authentication",
          State: data.State,
          Key: key,
          ConnectionIP: connectionIP,
          RedirectIP: requestIP,
        }),
      };
    }
  }
  client.Unsubscribe(oauth2SubscriptionTopic);
  client.Send(
    new Message(
      oauth2SubscriptionTopic,
      JSON.stringify({ state: data.State, code: data.Code, error: data.Error || undefined }),
    ),
  );
  if (data.Error || !data.Code) {
    app
      .Logger()
      .Warn("Failed OAuth2 redirect due to an error or missing code parameter", "error", data.Error, "clientId", data.State);
    return failure();
  }
  return { status: 200, html: RenderOAuth2RedirectSuccess({ PageTitle: "Authentication completed" }) };
}

// PocketBun's coordinator probes ownership before executing on the worker that owns the client.
export function deliverClusterOAuth2RedirectLocally(
  app: App,
  operation: Extract<CoordinatorDeliveryOperation, { kind: "oauth2.deliver" }>,
): string {
  const client = findClient(app, operation.clientId);
  if (!client) return "absent";
  if (operation.mode === "probe") return "present";
  return JSON.stringify(processRedirect(app, client, operation.requestIP, JSON.parse(operation.data) as RedirectOperation));
}

async function readRedirectData(event: RequestEvent): Promise<OAuth2RedirectData> {
  const data: OAuth2RedirectData = { State: "", Code: "", Error: "", AppleUser: "" };

  if (event.request.method === "POST") {
    const contentType = event.request.headers.get("content-type") ?? "";
    try {
      if (contentType.includes("application/json")) {
        const bound = await readRequestTextAndRebind(event.request);
        event.request = bound.request;
        const parsed = JSON.parse(bound.text) as unknown;
        if (parsed && typeof parsed === "object") {
          const raw = parsed as Record<string, unknown>;
          for (const key of ["state", "code", "error"]) {
            if (raw[key] != null && typeof raw[key] !== "string") throw new Error("invalid OAuth2 redirect data");
          }
          data.State = typeof raw.state === "string" ? raw.state : "";
          data.Code = typeof raw.code === "string" ? raw.code : "";
          data.Error = typeof raw.error === "string" ? raw.error : "";
          // Match upstream `json:"-"` behavior for AppleUser: ignore JSON "user".
          data.AppleUser = "";
        }
        return data;
      }

      const bound = await readRequestTextAndRebind(event.request);
      event.request = bound.request;
      const body = bound.text;
      const params = new URLSearchParams(body);
      data.State = params.get("state") ?? "";
      data.Code = params.get("code") ?? "";
      data.Error = params.get("error") ?? "";
      data.AppleUser = params.get("user") ?? "";
      return data;
    } catch (error) {
      event.app.Logger().Warn("Failed to read OAuth2 redirect data", "error", error);
      return data;
    }
  }

  const url = event.requestUrl();
  data.State = url.searchParams.get("state") ?? "";
  data.Code = url.searchParams.get("code") ?? "";
  data.Error = url.searchParams.get("error") ?? "";

  return data;
}

// parseAndStoreAppleRedirectName extracts the first and last name
// from serializedNameData and temporary store them in the app.Store.
//
// This is hacky workaround to forward safely and seamlessly the Apple
// redirect user's name back to the OAuth2 auth handler.
//
// Note that currently Apple is the only provider that behaves like this and
// for now it is unnecessary to check whether the redirect is coming from Apple or not.
//
// Ideally this shouldn't be needed and will be removed in the future
// once Apple adds a dedicated userinfo endpoint.
async function parseAndStoreAppleRedirectName(app: App, nameKey: string, serializedNameData: string): Promise<Error | null> {
  if (!serializedNameData) {
    return null;
  }

  if (nameKey.length > 1000) {
    return new Error("nameKey is too large");
  }

  let extracted: { name?: { firstName?: string; lastName?: string } } = {};
  try {
    extracted = JSON.parse(serializedNameData) as { name?: { firstName?: string; lastName?: string } };
  } catch (error) {
    return error as Error;
  }

  const first = extracted.name?.firstName ?? "";
  const last = extracted.name?.lastName ?? "";
  let fullName = `${first} ${last}`.trim();

  if (fullName.length > 150) {
    fullName = fullName.slice(0, 150);
  }

  if (!fullName) {
    return null;
  }

  await putExpiringValue(app, nameKey, fullName, 60 * 1000);

  return null;
}
