# Upgrade PocketBun to Bun v1.5 and Adopt Native Toolchain, APIs, and AOT

This ExecPlan is a living document. The sections `Progress`, `Surprises & Discoveries`, `Decision Log`, and `Outcomes & Retrospective` must be kept up to date as work proceeds. This document follows `.agents/PLANS.md`.

## Purpose / Big Picture

PocketBun is a Bun-native TypeScript port of PocketBase that prioritizes observable PocketBase compatibility while taking full advantage of Bun's runtime and toolchain. Bun v1.5.0 adds a built-in type checker (`bun check`), linter (`bun lint`), formatter (`bun fmt`), declaration and AOT-source bundler (`bun build --dts`), an ahead-of-time native compiler (`bun compile`), ZIP support in `Bun.Archive` and `node:zlib`, HTTP/2 in `Bun.serve()`, streaming `Bun.write(path, response)`, Rust rewrites of 16 C/C++ libraries (5.7x faster gzip, 7.1x faster WebP encoding, 18x faster `structuredClone()`, native Windows IOCP replacing libuv), and large idle CPU and memory reductions.

With this work complete, PocketBun requires Bun `>=1.5.0` across all packages, templates, examples, CI workflows, and docs; removes `oxfmt`, `oxlint`, `oxlint-tsgolint`, and `scripts/build_declarations.ts` in favor of Bun 1.5's native `bun fmt`, `bun lint --type-aware`, `bun check`, and `bun build --dts`; makes `typescript` an optional peer dependency; replaces the byte-by-byte JavaScript streaming CRC32 in `src/tools/archive/create.ts` with native `node:zlib` `crc32()` (7.2x faster streaming backups); fixes OAuth2 provider logo asset resolution for `dist/` and AOT executables; audits all Bun 1.5 breaking changes and watchlist entries; and provides verified AOT (`bun compile`) benchmarks and deployment guidance.

## Progress

- [x] (2026-12-19 10:15Z) Read the full Bun v1.5 release notes (`https://bun.sh/blog/bun-v1.5`) and ran initial probes against local Bun `1.5.0`.
- [x] (2026-12-19 10:25Z) Authored `.agents/EXECPLAN.md` covering baseline upgrade, native toolchain adoption, breaking-change and watchlist audit, runtime API evaluation, AOT compiler investigation and benchmarking, and documentation/verification.
- [x] (2026-12-19 10:30Z) Milestone 1: Raised minimum Bun requirement to `1.5.0` across packages, templates, examples, CI, and docs; updated `@types/bun` to `^1.5.0`; replaced `oxfmt`, `oxlint`, `oxlint-tsgolint`, and `scripts/build_declarations.ts` with `bunfig.toml`, `bun fmt`, `bun lint --type-aware`, `bun check`, and `bun build --dts`; made `typescript` an optional peer dependency with an actionable CLI error in `src/cmd/server_js.ts`; fixed two un-awaited `.rejects.toThrow(...)` assertions surfaced by `@types/bun@1.5.0` + `bun lint --type-aware` plus minor lint diagnostics; applied one-time `bun fmt` import-sort formatting.
- [x] (2026-12-19 10:33Z) Milestone 2: Audited Bun 1.5 breaking changes, ran `bun run test:cluster-runtime` and `bun test --isolate=modules`, retired `bun --no-orphans` port `0` from `docs/maintainers/bun-issues-watchlist.md`, updated remaining watchlist items (`#15589`, `#18701`, `#28609`, `#27482`, S3 parity, `HeapProfiler`) for Bun `1.5.0`, and documented Bun 1.5 glob extglob/brace-range support in `docs/users/differences.md`.
- [x] (2026-12-19 10:35Z) Milestone 3: Qualified `Bun.Archive` ZIP, `node:zlib` CRC32/ZIP, `Bun.write` streaming, `Bun.serve()` HTTP/2, `Bun.Image`, and remaining Bun 1.5 APIs; retained streaming ZIP64 in `src/tools/archive/` and replaced the JS byte-by-byte CRC32 loop in `src/tools/archive/create.ts` with native `node:zlib` `crc32()` (426.9 ms -> 58.9 ms on 64 MiB).
- [x] (2026-12-19 10:42Z) Milestone 4: Investigated `bun build --dts` `.aot.ts` emitter failures (documented on watchlist), fixed `src/tools/auth/provider_metadata.ts` to resolve OAuth2 SVG logos via `DistDirFS.root` for `dist/` and AOT binaries, verified `bun test --aot` (74/74 pass) and standalone AOT CLI + `pb_hooks` + `pb_migrations` + Admin UI + SSE smoke tests, and ran full JIT vs AOT cold-start, idle/peak RSS, and scenario throughput benchmarks.
- [x] (2026-12-19 10:47Z) Milestone 5: Rebuilt and verified docs (including new `going-to-production` AOT overlay), updated `AGENTS.md`, `docs/maintainers/README.md`, and `CHANGELOG.md`, and passed `docs:check`, `format`, `check:versions`, `typecheck`, `typecheck:package`, `lint`, `test:cluster-runtime`, full `bun test` (2,069/2,069 pass), and Playwright `bun run e2e` (4/4 pass).

## Surprises & Discoveries

- Observation: Upgrading `@types/bun` to `1.5.0` and running `bun lint --type-aware` immediately caught two silent un-awaited `.rejects.toThrow(...)` assertions in `src/core/base.test.ts:624` and `src/tools/auth/oidc.test.ts:277` caused by Bun 1.5's breaking change that makes async matchers return promises instead of blocking.
  Evidence: `@typescript-eslint/no-floating-promises` reported both lines in 93 ms; both now use `await expect(...).rejects.toThrow(...)`.

- Observation: `bun check`, `bun lint --type-aware`, `bun fmt`, and `bun build --dts` are dramatically faster than the external tools they replace.
  Evidence: `bun run typecheck` ran 865 files in 47.7 ms; `bun run lint` ran 619 files in 94.4 ms; `bun run format` checked 637 files in 12.6 ms; `bun run build` bundled 290 modules and emitted all `.d.ts` files in 243 ms; `bun run typecheck:package` verified consumer `NodeNext` declarations in 40.7 ms.

- Observation: `Bun.Archive` ZIP creation and extraction are fast for small in-memory workloads, but buffer incompressible file contents in RAM and reject symlink entries inside PocketBase-generated ZIP archives.
  Evidence: On a 64 MiB random file, `new Bun.Archive({ "random64.bin": Bun.file(...) }, { format: "zip" })` increased RSS from 7.2 MiB to 79.6 MiB (+72.4 MiB), and `new Bun.Archive(Bun.file(symZip)).extract(...)` threw `ERR_ZIP_INVALID_ARCHIVE: entry "link.txt" has more than one type` on an archive produced by PocketBun `Create()`. Meanwhile, replacing the JS byte-by-byte `updateCrc32` loop in `src/tools/archive/create.ts` with native `node:zlib` `crc32()` cut 64 MiB streaming ZIP64 creation from 426.9 ms to 58.9 ms (7.2x faster) while preserving streaming memory bounds, >4 GiB ZIP64 support, dynamic live-backup exclusions, and PocketBase symlink-skip parity.

- Observation: `bun build --dts` emits valid `.js` and `.d.ts` files for PocketBun, but omits `index.aot.ts` due to Bun 1.5.0 `.aot.ts` bundler identifier-renaming and syntax bugs across large multi-module TypeScript graphs.
  Evidence: Bisecting `src/` showed `TS1005: '{' expected`, `TS2451: Cannot redeclare block-scoped variable 'Record2'`, missing renamed base class on `FilesystemNewWriterEvent`, and `ImportMeta.url` typing inside Bun's generated `.aot.ts` output. Consumer `bun compile` builds still succeed cleanly against `dist/index.js` (650 ms build, 70 MB binary, 41.2 MiB idle RSS, Admin UI 200).

- Observation: `src/tools/auth/provider_metadata.ts` previously resolved OAuth2 SVG logos only via `"../../../vendor/pocketbase-admin-ui/dist/images/oauth2"`, which broke in bundled `dist/index.js` and AOT executables; switching it to `join(DistDirFS.root, "images/oauth2")` fixed all three layouts.
  Evidence: Caught by `bun check --aot` warning `TS100098` and verified with `oauth2ProviderLogo(newProviderByName("google")).length === 674`.

- Observation: Bun 1.5 AOT (`bun compile`) delivers transformative startup and memory improvements for PocketBun while matching or nearly matching warmed-up JIT throughput.
  Evidence (local macOS arm64, Bun 1.5.0):
  - Cold start to first `/api/health` (5-run median): 60.6 ms (JIT) -> 18.8 ms (AOT standalone, 3.2x faster) and 27.6 ms (AOT `--no-compile-runtime` `.aot`).
  - Idle server RSS: 66.6 MiB (JIT) -> 39.7 MiB (AOT, -40%), 40.0 MiB with embedded Admin UI (`/_/` 200 from `/tmp`).
  - Binary/artifact sizes: 135 MB (`bun build --compile` JIT) -> 68–72 MB (`bun compile` AOT, ~70 MB with Admin UI embedded) -> 12 MB (`bun compile --no-compile-runtime`).
  - `list-records` cold (0 warmup, 200 reqs, c=1): JIT 6,978 req/s (p99 0.312 ms, peak RSS 49.4 MiB) vs AOT 8,768 req/s (+26%, p99 0.193 ms, peak RSS 15.3 MiB / -69%).
  - `list-records` warm (5s, c=10): JIT 39,331 req/s (p99 0.842 ms, peak RSS 76.8 MiB) vs AOT 39,719 req/s (+1%, p99 0.540 ms / -36%, peak RSS 23.1 MiB / -70%).
  - `list-posts25k-author-check` warm (5s, c=10): JIT 826 req/s (peak RSS 59.9 MiB) vs AOT 766 req/s (-7%, peak RSS 19.7 MiB / -67%).
  - `create-posts10k` warm (5s, c=10): JIT 18,712 req/s (peak RSS 83.0 MiB) vs AOT 17,781 req/s (-5%, peak RSS 24.1 MiB / -71%).
  - `delete-posts25k` warm (25k reqs, c=10): JIT 13,487 req/s (p95 1.265 ms, peak RSS 73.0 MiB) vs AOT 14,098 req/s (+5%, p95 1.042 ms, peak RSS 25.3 MiB / -65%).

## Decision Log

- Decision: Target Bun `>=1.5.0` across `package.json`, `create-pocketbun`, `examples`, CI workflows, and docs.
  Rationale: Required to embrace Bun 1.5's native toolchain (`bun check`, `bun lint`, `bun fmt`, `bun build --dts`), AOT compiler, and runtime improvements cleanly.
  Date/Author: 2026-12-19 / Antigravity

- Decision: Consolidate formatter and linter config into `bunfig.toml` and delete `.oxfmtrc.jsonc`, `.oxlintrc.json`, `scripts/build_declarations.ts`, `oxfmt`, `oxlint`, and `oxlint-tsgolint`.
  Rationale: Removes 3 devDependencies (4 installed packages including native binaries) and custom post-processing while keeping full type-aware linting (`bun lint --type-aware`), faster checks (<100 ms), and built-in `bun:test` rules. Pragmatic Go-port style rules (`no-unsafe-*`, `no-explicit-any`, `require-await`, etc.) remain disabled in `bunfig.toml` per `AGENTS.md`.
  Date/Author: 2026-12-19 / Antigravity

- Decision: Mark `typescript` as an optional peer dependency (`peerDependenciesMeta.typescript.optional = true`), keep it in `devDependencies` for `types_runtime_contract.test.ts` and `case_codemod.test.ts`, and return an actionable error in `src/cmd/server_js.ts` if a user runs `pocketbun server-js upgrade-source` without `typescript` installed.
  Rationale: Normal PocketBun users no longer need `typescript` installed just to run or typecheck with Bun 1.5, while the optional upgrade codemod remains available when `typescript` is present.
  Date/Author: 2026-12-19 / Antigravity

- Decision: Keep custom streaming ZIP64 in `src/tools/archive/` instead of switching to `Bun.Archive` ZIP, and upgrade streaming CRC32 to native `node:zlib` `crc32()`.
  Rationale: `Bun.Archive` buffers large files in RAM (+72 MiB on 64 MiB), rejects symlink entries from PocketBase archives, and lacks live-backup dynamic exclusion hooks. Native `zlib.crc32()` gives a 7.2x speedup while preserving every streaming and compatibility guarantee.
  Date/Author: 2026-12-19 / Antigravity

- Decision: Do not enable `http2: true` by default in `src/apis/serve.ts`, and defer adopting `Bun.write(path, response)`, `bun:sqlite` UDFs, `Bun.diff`, `Bun.FetchSession`, `Promise.allKeyed`, `import.meta.glob`, `Bun.ModuleGraph`, and `Bun.redis`.
  Rationale: PocketBun terminates TLS/HTTP2 at a reverse proxy, and Bun 1.5 notes WebSockets do not yet work over HTTP/2. None of the other new APIs fill an unmet PocketBase compatibility or performance gap without unnecessary churn.
  Date/Author: 2026-12-19 / Antigravity

- Decision: Keep PocketBun published as an npm package without `"aot"` export condition for now (tracking Bun 1.5.0's `.aot.ts` emitter bug on `docs/maintainers/bun-issues-watchlist.md`), and document verified `bun compile` recipes (including `--asset`, `--aot-allow-code-from-disk`, and `--no-compile-runtime`) in `docs/users/going-to-production.md`.
  Rationale: Consumer `bun compile` builds already work cleanly against `dist/index.js` and deliver ~3x faster startup and ~40%–70% lower memory; precompiled `.aot` artifacts require exact Bun-version matching and should be built by operators/users rather than shipped on npm.
  Date/Author: 2026-12-19 / Antigravity

## Outcomes & Retrospective

All five milestones are implemented on `master` (uncommitted for owner review). PocketBun now runs cleanly on Bun `>=1.5.0` with a lighter dependency tree (removed `oxfmt`, `oxlint`, `oxlint-tsgolint`, and `scripts/build_declarations.ts`; made `typescript` optional for consumers), sub-100 ms native `bun fmt`/`bun lint`/`bun check` feedback loops, a 7.2x faster streaming ZIP64 CRC32 path, fixed OAuth2 logo resolution for `dist/` and AOT builds, updated watchlist and generated docs, and measured AOT benchmark numbers showing 3.2x faster cold starts and 40%–71% lower idle/peak memory with throughput parity against Bun 1.5 JIT. Full test suite passed 2,069/2,069 tests alongside `check:versions`, `docs:check`, `format`, `typecheck`, `typecheck:package`, `lint`, and `test:cluster-runtime`.

## Context and Orientation

PocketBun lives at `/Users/pekeler/Projects/pocketbun` (version `0.43.3-pocketbun.0`, targeting PocketBase `v0.43.3`). `bunfig.toml` configures Bun 1.5's native formatter (`[fmt]`) and type-aware linter (`[lint]`). `scripts/check_versions.ts` validates Bun `1.5.0` alignment across `package.json`, `create-pocketbun`, `examples`, CI workflows, and `README.md`. User docs under `docs/users/` are generated from upstream docs plus overlays under `scripts/docs/overlays/` via `bun run docs:rebuild` and checked with `bun run docs:check`.

## Plan of Work

All planned milestones (baseline upgrade & native toolchain, breaking-change & watchlist audit, Bun 1.5 runtime API spikes & `zlib.crc32` adoption, AOT compiler readiness & benchmarking, and docs/changelog/verification) have been executed as recorded in `Progress` and `Decision Log`.

## Concrete Steps

All verification commands run from `/Users/pekeler/Projects/pocketbun`:

    bun run docs:rebuild
    bun run docs:check
    bun run format:fix
    bun run check:versions
    bun run typecheck
    bun run typecheck:package
    bun run lint
    bun run test:cluster-runtime
    bun test --parallel=4 --concurrent --max-concurrency=8
    bun run e2e

## Validation and Acceptance

Observed results on Bun `1.5.0` (2026-12-19, macOS arm64):
- `bun run check:versions` -> `Version sources are aligned: PocketBase v0.43.3, PocketBun 0.43.3-pocketbun.0, Bun 1.5.0`
- `bun run docs:check` -> `Generated docs parity checks passed.`
- `bun run format` -> `All 637 files are formatted.`
- `bun run typecheck` -> `✓ No type errors in 865 files [47.65ms]`
- `bun run typecheck:package` -> `✓ No type errors in 334 files [40.67ms]`
- `bun run lint` -> `✓ No problems in 619 files [94.43ms]`
- `bun run test:cluster-runtime` -> exit 0 (22,301 source HTTP, 10,898 built HTTP, 5 restarts, orphan cleanup verified)
- `bun test --parallel=4 --concurrent --max-concurrency=8` -> `2069 pass, 0 fail, 11207 expect() calls [41.16s]`
- `bun run e2e` -> `4 passed (2.1s)`

## Idempotence and Recovery

All changes remain uncommitted on `master` for owner review (`git status` / `git diff`). All temporary AOT binaries under `.tmp/aot-bench` have been removed. Every build, docs, and check command is repeatable.

## Artifacts and Notes

AOT CLI smoke test against a standalone binary compiled with `--aot-allow-code-from-disk --external typescript --asset vendor/pocketbase-admin-ui/dist --asset src/ui/admin_branding.js --asset package.json --asset src/plugins/jsvm/internal/types/generated/types.d.ts`:

    health: 200, admin: 200, branding: 200, hookStatus: 200 ({ ok: true, mode: "aot-cli" }), sse: 200 (PB_CONNECT), typesGenerated: true

## Interfaces and Dependencies

- Minimum Bun engine: `>=1.5.0` in `package.json`, `create-pocketbun/package.json`, `create-pocketbun/template/simple/package.json`, `examples/simple/package.json`, `examples/advanced/package.json`.
- Removed `devDependencies`: `oxfmt`, `oxlint`, `oxlint-tsgolint`. Removed files: `.oxfmtrc.jsonc`, `.oxlintrc.json`, `scripts/build_declarations.ts`. Added file: `bunfig.toml`.
- Updated `devDependencies`: `@types/bun` `^1.5.0`; `typescript` `^5.9.3` (kept for contract/codemod tests).
- Updated `peerDependenciesMeta`: `typescript` marked `"optional": true`.

Revision note, 2026-12-19 / Antigravity: Updated plan after completing Milestones 1 through 5 with verified tool timings, Bun.Archive vs zlib.crc32 measurements, AOT vs JIT benchmarks, watchlist updates, and full test results.
