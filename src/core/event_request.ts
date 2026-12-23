// Ported from pocketbase/core/event_request.go

import { normalizeIP } from "../internal/compat/ip.ts";
import { readRequestTextAndRebind } from "../internal/compat/request_body.ts";
import { Event } from "../tools/router/event.ts";
import type { App } from "./app.ts";
import { Record as RecordModel } from "./record_model.ts";

export const RequestInfoContextDefault = "default";
export const RequestInfoContextExpand = "expand";
export const RequestInfoContextRealtime = "realtime";
export const RequestInfoContextProtectedFile = "protectedFile";
export const RequestInfoContextBatch = "batch";
export const RequestInfoContextOAuth2 = "oauth2";
export const RequestInfoContextOTP = "otp";
export const RequestInfoContextPasswordAuth = "password";

// Common request store keys used by middlewares and handlers.
export const RequestEventKeyInfoContext = "infoContext";

// RequestInfo defines a HTTP request data struct, usually used
// as part of the `@request.*` filter resolver.
//
// The Query and Headers fields contains only the first value for each found entry.
export type RequestInfo = {
  query: Record<string, string>;
  headers: Record<string, string>;
  body: Record<string, unknown>;
  auth: RecordModel | null;
  method: string;
  context: string;
};

// The JSVM RequestInfo constructor and the request cache share these methods.
// Keep RequestInfo above as the data shape for filters and other plain inputs.
export class RequestInfoData implements RequestInfo {
  query: Record<string, string> = {};
  headers: Record<string, string> = {};
  body: Record<string, unknown> = {};
  auth: RecordModel | null = null;
  method = "";
  context = RequestInfoContextDefault;

  constructor(data?: Partial<RequestInfo>) {
    if (data) {
      Object.assign(this, data);
    }
  }

  // HasSuperuserAuth checks whether the current RequestInfo instance
  // has superuser authentication loaded.
  hasSuperuserAuth(): boolean {
    return this.auth !== null && this.auth.isSuperuser();
  }

  // Clone creates a new shallow copy of the current RequestInfo and its Auth record (if any).
  clone(): RequestInfoData {
    return new RequestInfoData({
      query: { ...this.query },
      headers: { ...this.headers },
      body: { ...this.body },
      auth: this.auth?.Fresh() ?? null,
      method: this.method,
      context: this.context,
    });
  }
}

const embeddedPrototypes = new WeakSet<object>();

// Go promotes the fields and methods of the embedded *RequestEvent to the hook
// events (eg. e.auth, e.requestInfo()). JS has no embedding, so this defines
// forwarding members once per event class. Own members always win.
export function embedRequestEvent(target: object, requestEvent: RequestEvent): void {
  const prototype = Object.getPrototypeOf(target) as object;
  if (embeddedPrototypes.has(prototype)) {
    return;
  }
  embeddedPrototypes.add(prototype);
  for (let source: object = requestEvent; source !== Object.prototype; source = Object.getPrototypeOf(source) as object) {
    for (const key of Reflect.ownKeys(source)) {
      if (key in target) {
        continue;
      }
      // JSVM uses method descriptors to unwrap arguments and wrap results.
      // Share the forwarder across instances and use the current request as its receiver.
      const method = source !== requestEvent ? Object.getOwnPropertyDescriptor(source, key)?.value : undefined;
      if (typeof method === "function") {
        Object.defineProperty(prototype, key, {
          configurable: true,
          writable: true,
          value(this: { RequestEvent: RequestEvent }, ...args: unknown[]) {
            return method.apply(this.RequestEvent, args);
          },
        });
        continue;
      }
      Object.defineProperty(prototype, key, {
        configurable: true,
        get(this: { RequestEvent: RequestEvent }) {
          return Reflect.get(this.RequestEvent, key);
        },
        set(this: { RequestEvent: RequestEvent }, value: unknown) {
          Reflect.set(this.RequestEvent, key, value);
        },
      });
    }
  }
}

// RequestEvent defines the PocketBase router handler event.
export class RequestEvent extends Event {
  app: App;
  auth: RecordModel | null;
  pattern: string;
  #cachedRequestInfo: RequestInfoData | null = null;
  #cachedBody: Record<string, unknown> | Error | null = null;
  #stopSignal: { stopped: boolean; error?: Error } | null = null;
  #rawHeaders: Record<string, string[]> | null = null;

  constructor(options: {
    app: App;
    request: Request;
    params?: Record<string, string>;
    remoteAddress?: string | null;
    remoteAddressResolver?: (() => string | null) | null;
    pattern?: string;
    rawHeaders?: Record<string, string[]>;
    requestUrl?: URL;
  }) {
    super({
      request: options.request,
      params: options.params,
      remoteAddress: options.remoteAddress,
      remoteAddressResolver: options.remoteAddressResolver,
      requestUrl: options.requestUrl,
    });
    this.app = options.app;
    this.auth = null;
    this.pattern = options.pattern ?? "";
    if (options.rawHeaders) {
      const normalized: Record<string, string[]> = {};
      for (const [key, values] of Object.entries(options.rawHeaders)) {
        normalized[key.toLowerCase()] = values;
      }
      this.#rawHeaders = normalized;
    }
  }

  // RealIP returns the "real" IP address from the configured trusted proxy headers.
  //
  // If Settings.TrustedProxy is not configured or the found IP is empty,
  // it fallbacks to e.RemoteIP().
  //
  // NB!
  // Be careful when used in a security critical context as it relies on
  // the trusted proxy to be properly configured and your app to be accessible only through it.
  // If you are not sure, use e.RemoteIP().
  realIP(): string {
    const settings = this.app.settings();

    for (const header of settings.trustedProxy.headers) {
      const rawValues = this.#rawHeaders?.[header.toLowerCase()];
      const headerValue = rawValues?.length ? rawValues[rawValues.length - 1] : this.request.headers.get(header);
      if (!headerValue) {
        continue;
      }

      const ips = headerValue
        .split(",")
        .map((ip) => ip.trim())
        .filter(Boolean);
      if (ips.length === 0) {
        continue;
      }

      if (settings.trustedProxy.useLeftmostIP) {
        for (const ip of ips) {
          const normalized = normalizeIP(ip);
          if (normalized) {
            return normalized;
          }
        }
      } else {
        for (let i = ips.length - 1; i >= 0; i -= 1) {
          const ip = ips[i];
          if (!ip) {
            continue;
          }
          const normalized = normalizeIP(ip);
          if (normalized) {
            return normalized;
          }
        }
      }
    }

    return this.remoteIP();
  }

  // HasSuperuserAuth checks whether the current RequestEvent has superuser authentication loaded.
  hasSuperuserAuth(): boolean {
    return this.auth !== null && this.auth.isSuperuser();
  }

  // RequestInfo parses the current request into RequestInfo instance.
  //
  // Note that the returned result is cached to avoid copying the request data multiple times
  // but the auth state and other common store items are always refreshed in case they were changed by another handler.
  async requestInfo(): Promise<RequestInfoData> {
    if (!this.#cachedRequestInfo && !this.#cachedBody) {
      await this.#resolveBoundBody();
    }
    return this.requestInfoSync();
  }

  // Bun reads bodies asynchronously. API handlers bind the body before hooks
  // run, so JSVM can read the same request info synchronously.
  requestInfoSync(): RequestInfoData {
    if (!this.#cachedRequestInfo) {
      if (this.#cachedBody instanceof Error) {
        throw this.#cachedBody;
      }
      if (!this.#cachedBody && this.request.body) {
        throw new Error("Request body must be parsed with await event.requestInfo() before synchronous access.");
      }
      // (re)init e.cachedRequestInfo based on the current request event
      this.#cachedRequestInfo = this.newRequestInfo(this.#cachedBody);
    } else {
      this.#cachedRequestInfo.auth = this.auth;
      this.#cachedRequestInfo.context = this.#requestInfoContext();
    }
    return this.#cachedRequestInfo;
  }

  #requestInfoContext(): string {
    const context = this.Get(RequestEventKeyInfoContext);
    return typeof context === "string" && context ? context : RequestInfoContextDefault;
  }

  // Record writes supply their own file-aware body after parsing.
  newRequestInfo(body: Record<string, unknown> | null = null): RequestInfoData {
    const info = new RequestInfoData();
    info.auth = this.auth;
    info.method = this.request.method;
    info.context = this.#requestInfoContext();
    if (body) {
      info.body = body;
    }

    // PocketBun perf deviation (behavior-compatible): lazily compute request query/headers.
    // Most hot paths read only `body`/`auth`, so avoid per-request map population unless needed.
    let lazyQuery: Record<string, string> | null = null;
    let lazyHeaders: Record<string, string> | null = null;

    // extract the first value of all query params
    Object.defineProperty(info, "query", {
      enumerable: true,
      configurable: true,
      get: () => {
        if (lazyQuery) {
          return lazyQuery;
        }
        const rawUrl = this.request.url;
        if (!rawUrl.includes("?")) {
          lazyQuery = {};
          return lazyQuery;
        }
        lazyQuery = parseRequestInfoQuery(this.requestUrl().searchParams);
        return lazyQuery;
      },
      set: (value: Record<string, string>) => {
        lazyQuery = value;
      },
    });

    // extract the first value of all headers and normalize the keys
    // ("X-Token" is converted to "x_token")
    Object.defineProperty(info, "headers", {
      enumerable: true,
      configurable: true,
      get: () => {
        if (lazyHeaders) {
          return lazyHeaders;
        }
        lazyHeaders = parseRequestInfoHeaders(this.request.headers);
        return lazyHeaders;
      },
      set: (value: Record<string, string>) => {
        lazyHeaders = value;
      },
    });

    return info;
  }

  override async bindBody<T extends object>(target: T): Promise<void> {
    const body = await this.#resolveBoundBody();
    Object.assign(target, body);
  }

  setStopSignal(signal: { stopped: boolean; error?: Error } | null): void {
    this.#stopSignal = signal;
  }

  // Reuse data parsed by an endpoint's own decoder without eagerly building
  // request info or replacing data a middleware has already bound.
  cacheRequestBody(body: Record<string, unknown>): void {
    this.#cachedBody ??= body;
  }

  // Some endpoints accept a body but never read it themselves. Only surface
  // a binding error if a hook actually requests the data, as in PocketBase.
  async prepareRequestBody(): Promise<void> {
    try {
      await this.#resolveBoundBody();
    } catch (error) {
      this.#cachedBody = error instanceof Error ? error : new Error(String(error));
    }
  }

  // setRequestInfo pre-populates the cached request info after file-aware parsing.
  setRequestInfo(info: RequestInfo): void {
    this.#cachedRequestInfo = info instanceof RequestInfoData ? info : new RequestInfoData(info);
    this.#cachedBody = info.body;
  }

  SetRequestInfo(info: RequestInfo): void {
    this.setRequestInfo(info);
  }

  getStopSignal(): { stopped: boolean; error?: Error } | null {
    return this.#stopSignal;
  }

  async #resolveBoundBody(): Promise<Record<string, unknown>> {
    if (this.#cachedRequestInfo) {
      return this.#cachedRequestInfo.body;
    }

    if (this.#cachedBody instanceof Error) {
      throw this.#cachedBody;
    }
    if (this.#cachedBody) {
      return this.#cachedBody;
    }

    let body: Record<string, unknown>;
    // PocketBun perf deviation (behavior-compatible for bindBody callers):
    // parse JSON directly from the original request stream to avoid clone()
    // overhead on hot write paths; the parsed object is cached for subsequent calls.
    const contentType = (this.request.headers.get("content-type") ?? "").toLowerCase();
    if (contentType.startsWith("application/json")) {
      const bound = await bindJSONBody(this.request);
      this.request = bound.request;
      body = bound.body;
    } else {
      body = {};
      await super.bindBody(body);
    }
    this.#cachedBody = body;
    return body;
  }
}

async function bindJSONBody(request: Request): Promise<{ request: Request; body: Record<string, unknown> }> {
  if (!request.body) {
    return { request, body: {} };
  }

  const contentLengthRaw = request.headers.get("content-length");
  if (contentLengthRaw !== null) {
    const contentLength = Number(contentLengthRaw);
    if (!Number.isNaN(contentLength) && contentLength === 0) {
      return { request, body: {} };
    }
  }

  const bound = await readRequestTextAndRebind(request);
  const rebound = bound.request;
  const raw = bound.text;
  if (raw.trim() === "") {
    return { request: rebound, body: {} };
  }

  const parsed = JSON.parse(raw) as unknown;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { request: rebound, body: {} };
  }

  return { request: rebound, body: parsed as Record<string, unknown> };
}

function snakecase(input: string): string {
  const cached = snakecaseCache.get(input);
  if (cached != null) {
    return cached;
  }

  const normalized = input
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[-\s]+/g, "_")
    .toLowerCase();

  // Keep the cache bounded since header names are low-cardinality in practice.
  if (snakecaseCache.size >= 256) {
    snakecaseCache.clear();
  }
  snakecaseCache.set(input, normalized);

  return normalized;
}

// PocketBun perf deviation (behavior-compatible): bounded cache for normalized header keys.
const snakecaseCache = new Map<string, string>();

function parseRequestInfoQuery(searchParams: URLSearchParams): Record<string, string> {
  const query: Record<string, string> = {};
  for (const [key, value] of searchParams.entries()) {
    if (!(key in query)) {
      query[key] = value;
    }
  }
  return query;
}

function parseRequestInfoHeaders(headers: Headers): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of headers.entries()) {
    if (!value) {
      continue;
    }
    const normalizedKey = snakecase(key ?? "");
    if (!normalizedKey) {
      continue;
    }
    out[normalizedKey] = value;
  }
  return out;
}
