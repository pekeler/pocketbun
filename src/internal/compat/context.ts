// PocketBun-only: Go-style cancellation and deadline checks for Bun app operations.
export const baseAppContext = Object.freeze({
  value: (key: unknown) => (key === "pbBaseApp" ? true : null),
  err: () => null,
  deadline: (): [Date, boolean] => [new Date(0), false],
  done: () => undefined,
});

export function contextError(ctx: unknown): Error | null {
  if (!ctx || typeof ctx !== "object") return null;
  if (ctx instanceof AbortSignal) return ctx.aborted ? new Error("context canceled") : null;
  const context = ctx as { err?: () => unknown; Err?: () => unknown };
  const err = context.err?.() ?? context.Err?.();
  return err ? (err instanceof Error ? err : new Error(typeof err === "string" ? err : "context canceled")) : null;
}

// Ported from pocketbase/plugins/jsvm/binds.go TimeoutContext binding.
// Bun SQLite executes synchronously, so deadlines are checked at operation boundaries.
export class TimeoutContext {
  #deadline: number;
  #parent: unknown;
  #controller = new AbortController();
  #signal: AbortSignal;
  #timer: ReturnType<typeof setTimeout> | null = null;

  constructor(seconds: number, parent?: unknown) {
    if (!Number.isSafeInteger(seconds))
      throw new Error("ContextWithTimeout first argument must be a valid duration number in seconds");
    this.#deadline = Date.now() + seconds * 1000;
    const parentDeadline = (parent as { deadline?: () => [Date, boolean] } | null)?.deadline?.();
    if (parentDeadline?.[1]) this.#deadline = Math.min(this.#deadline, parentDeadline[0].getTime());
    this.#parent = parent;
    const parentSignal = contextSignal(parent);
    this.#signal = parentSignal ? AbortSignal.any([this.#controller.signal, parentSignal]) : this.#controller.signal;
    this.#schedule();
  }
  #schedule(): void {
    if (this.err()) return;
    // Bun timers overflow above the signed 32-bit millisecond range.
    this.#timer = setTimeout(() => this.#schedule(), Math.min(2147483647, Math.max(0, this.#deadline - Date.now())));
    this.#timer.unref();
  }
  done(): undefined {
    return undefined;
  }
  get signal(): AbortSignal {
    this.err();
    return this.#signal;
  }
  cancel(): void {
    if (this.#timer) clearTimeout(this.#timer);
    if (!this.err()) this.#controller.abort(new Error("context canceled"));
  }
  err(): Error | null {
    if (this.#signal.aborted) return this.#signal.reason instanceof Error ? this.#signal.reason : new Error("context canceled");
    const error = contextError(this.#parent) ?? (Date.now() >= this.#deadline ? new Error("context deadline exceeded") : null);
    if (error) {
      if (this.#timer) clearTimeout(this.#timer);
      this.#controller.abort(error);
    }
    return error;
  }
  deadline(): [Date, boolean] {
    return [new Date(this.#deadline), true];
  }
  value(key: unknown): unknown {
    return (this.#parent as { value?: (key: unknown) => unknown } | null)?.value?.(key) ?? null;
  }
}

// Converts context-backed I/O cancellation to the Web API used by Bun.
export function contextSignal(ctx: unknown): AbortSignal | null {
  if (ctx instanceof AbortSignal) return ctx;
  if (!ctx || typeof ctx !== "object") return null;
  const signal = (ctx as { signal?: AbortSignal }).signal;
  return signal instanceof AbortSignal ? signal : null;
}
