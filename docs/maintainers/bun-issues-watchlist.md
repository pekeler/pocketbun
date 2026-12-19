# Bun Issue Watchlist (PocketBun)

Last updated: 2026-12-19

This file tracks Bun issues that matter for PocketBun compatibility and workaround cleanup.

When any issue below is fixed upstream:
1. upgrade Bun in a focused branch,
2. remove the linked PocketBun workaround/deviation,
3. run full verification (`bun run format:fix`, `bun test --concurrent`, `bun run typecheck`, `bun run lint`),
4. keep removal only if compatibility/stability remains intact.

## Active Watchlist

| Area | Issue link | Status | PocketBun impact / note |
| --- | --- | --- | --- |
| `Bun.serve` `idleTimeout` capped at 255 | Canonical: https://github.com/oven-sh/bun/issues/15589 (our duplicate: https://github.com/oven-sh/bun/issues/27470, docs follow-up: https://github.com/oven-sh/bun/issues/27479) | canonical open; docs issue closed | We still pin server idle timeout to `255` in `src/apis/serve.ts` (`defaultServerIdleTimeoutSeconds`) and keep realtime SSE comment heartbeats in `src/apis/realtime.ts`. Local Bun `1.5.0` repro still throws `Bun.serve expects idleTimeout to be 255 or less` for `idleTimeout: 300`. |
| `bun:sqlite` PRAGMA parameter binding docs gap | https://github.com/oven-sh/bun/issues/27480 | open | This is a docs/SQLite-syntax gap, not a Bun runtime fix candidate. PocketBun now uses the table-valued `pragma_table_info(?)` form in `src/core/db_table.ts` so the lookup stays parameterized without inline SQL quoting. |
| Streaming / temp-file-backed multipart parsing for `Bun.serve` uploads | Canonical: https://github.com/oven-sh/bun/issues/18701 (our duplicate: https://github.com/oven-sh/bun/issues/28188) | canonical open; our duplicate closed | PocketBun still needs `src/internal/compat/request_form_data.ts` because Bun `1.5.0` does not yet expose a native streaming/temp-file-backed multipart server API for large uploads. |
| Playwright test runner under Bun fails on `.esm.preflight` resolution | https://github.com/oven-sh/bun/issues/28609 | open | Local Bun `1.5.0` still fails `bun --bun playwright test --list` with `Cannot find module '.../playwright.config.ts.esm.preflight'`. Keep `bun run e2e`, which launches the installed Playwright runner with its normal Node runtime, until the upstream issue is fixed. |
| `bun:test` `onTestFinished()` concurrent-test restriction | https://github.com/oven-sh/bun/issues/29236 | open | Fixed at runtime since Bun `1.4.0`: a local `test.concurrent(...)` repro can register `onTestFinished()` successfully. The issue remains open for its documentation follow-up. PocketBun can reconsider its earlier `try/finally` choice when touching those tests, but there is no reason to churn working cleanup code solely for this fix. |
| Windows `Bun.spawnSync` intermittent/early completion | https://github.com/oven-sh/bun/issues/27482 | closed; reopening requested for Bun `1.4.0` regression | Bun `1.5.0` replaced libuv with native IOCP on Windows, which may eliminate the `1.4.0` regression. Keep the atomic-result-file async-child path in `src/plugins/jsvm/binds.ts` until Windows CI confirms stability on Bun `1.5.0`. |
| Bun native S3 metadata / header parity | https://github.com/oven-sh/bun/issues/29595, https://github.com/oven-sh/bun/issues/17339, https://github.com/oven-sh/bun/issues/19301, https://github.com/oven-sh/bun/issues/16048 | open | Re-checked against `@types/bun@1.5.0` (`s3.d.ts`): native `Bun.S3Client` still lacks write-side `x-amz-meta-*` user metadata (`#17339`), `stat()` custom metadata/header readback (`#19301`), broader custom header/query passthrough (`#16048`), and first-class server-side copy (`#29595`). Keep `src/tools/filesystem/internal/s3blob/*`. |

## PocketBun Internal Candidate (Not Filed Yet)

- `bun build --dts` `.aot.ts` emitter fails on large multi-module TypeScript packages:
  - 2026-12-19 repro against Bun `1.5.0`: `bun build index.ts src/cli.ts --outdir dist --target bun --format esm --packages external --dts --tsconfig-override tsconfig.types.json` emits valid `.js` and `.d.ts` files, but warns and omits `index.aot.ts` due to bundled identifier-renaming / syntax errors (`TS1005`, `TS2451: Cannot redeclare block-scoped variable 'Record2'`, missing renamed base class on `FilesystemNewWriterEvent`, `ImportMeta.url` typing).
  - keep `"aot"` out of `package.json` `exports` until upstream fixes `.aot.ts` generation; consumer `bun compile` builds still work cleanly against `dist/index.js`.
- Multipart parsing after request body has already been touched/consumed:
  - current mitigation: native `Request` objects use request-scoped multipart caching in `src/internal/compat/request_form_data.ts`; non-`Request` doubles still fall back to `clone()` when available.
  - keep under observation; open a dedicated Bun issue if we can produce a stable upstream repro.

## Recently Resolved / Retired

| Area | Issue link | Status | PocketBun action |
| --- | --- | --- | --- |
| `bun --no-orphans` fails on ephemeral `Bun.serve({ port: 0 })` | internal probe | resolved in Bun `1.5.0` | Verified on Bun `1.5.0`: `bun --no-orphans -e 'const s = Bun.serve({ port: 0, fetch() { return new Response("ok"); } }); console.log(s.port); s.stop(true);'` now binds an ephemeral port cleanly instead of failing with `EADDRINUSE`. |
| Multipart binary truncation at null byte in `Request.formData()` | Canonical: https://github.com/oven-sh/bun/issues/26740 (our duplicate: https://github.com/oven-sh/bun/issues/27478) | closed in Bun `1.3.11` | No dedicated fallback parser workaround remains. Local Bun `1.3.12` repro still preserves `[31,139,8,0]` exactly. |
| `bun:test` `mock()` / `spyOn()` disposal typings | https://github.com/oven-sh/bun/issues/29234 | closed in Bun `1.3.14` | Removed the PocketBun test casts that were only needed for the old typings; the project now uses `@types/bun` `1.4.0`. |
| Default idle-timeout behavior for SSE/quiet streams docs clarity | https://github.com/oven-sh/bun/issues/27479 | closed | Bun docs were updated, but the runtime cap from issue `#15589` is still active so the PocketBun server workaround remains. |
| `bun:sqlite` WAL sidecar cleanup docs/behavior clarity | https://github.com/oven-sh/bun/issues/27481 | closed | Keep the explicit `SQLITE_FCNTL_PERSIST_WAL` call in `src/tools/dbx/connect_pragmas.ts` for deterministic cleanup that matches PocketBase expectations. |

## Quick Status Check Commands

```bash
gh api 'search/issues?q=repo:oven-sh/bun+is:issue+author:pekeler' --jq '.items[] | [.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/15589 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/26740 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/18701 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/28609 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/29236 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/16048 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/17339 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/19301 --jq '[.number, .state, .title, .html_url] | @tsv'
gh api repos/oven-sh/bun/issues/29595 --jq '[.number, .state, .title, .html_url] | @tsv'
```
