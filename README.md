# PocketBun

[![CI](https://github.com/pekeler/pocketbun/actions/workflows/ci.yml/badge.svg)](https://github.com/pekeler/pocketbun/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/pekeler/pocketbun?display_name=tag&sort=semver&color=brightgreen)](https://github.com/pekeler/pocketbun/releases/latest)

PocketBun is a port of [PocketBase](https://pocketbase.io) to TypeScript/Bun.

**Compatible with PocketBase `v0.43.3`.** Run `pocketbun --version` to see both versions for your installation.

> PocketBase is an open source Go backend that includes:
> 
> - embedded database (_SQLite_) with **realtime subscriptions**
> - built-in **files and users management**
> - convenient **Admin dashboard UI**
> - and simple **REST-ish API**
>
> PocketBase © 2022–present Gani Georgiev.

## Why?

PocketBase is a well-designed, self-hosted Backend-as-a-Service. You can extend it with Go and JavaScript, but the embedded JS engine has limited ES6/Node compatibility, making customizations difficult.

PocketBun is a semi-automated port that aims for maximum compatibility with PocketBase’s API and behavior while taking full advantage of everything that [Bun has to offer](https://bun.com). It's a version of PocketBase that feels native to JS/TS developers.

## Compatibility and upgrades

PocketBun uses SemVer independently of PocketBase. To stay on 1.x, run `bun add 'pocketbun@^1.0.0'`.

Before upgrading in production, read the [changelog](https://github.com/pekeler/pocketbun/blob/master/CHANGELOG.md), back up your data, and test migrations on a copy.

## Docs

[PocketBun docs](https://pekeler.github.io/pocketbun/)

## Installation

`bun add pocketbun` to add to an existing project, or `bun create pocketbun my-app` to create a new project.

PocketBun requires Bun `v1.5.0` or newer.

## Quick Start

Create a small server script (for example `server.ts`):

```ts
import { BaseApp, serveAsync } from "pocketbun";

const app = new BaseApp({ dataDir: "pb_data" });
await serveAsync(app, { httpAddr: "127.0.0.1:8090" });
```

Run it:

```sh
bun run server.ts
```

Then visit `http://127.0.0.1:8090/_/` for the Admin UI and `http://127.0.0.1:8090/api/health` for a basic API response.

## Vertical Scaling

For read-heavy deployments with spare CPU capacity, add `workers` to your custom server:

```ts
await serveAsync(app, {
  httpAddr: "127.0.0.1:8090",
  workers: 4,
});
```

If you use PocketBun's included executable and `pb_hooks` instead of a custom TypeScript entrypoint, pass `--workers` on the command line:

```sh
bun run pocketbun --workers=4 serve --http=127.0.0.1:8090
```

Your entrypoint runs in the primary and each worker, so keep top-level process setup safe to run once per process. On Linux, workers share the configured address. On macOS and Windows, they use consecutive loopback ports behind a reverse proxy. See the [production guide](docs/users/going-to-production.md#using-multiple-workers) for the cluster architecture, worker sizing, reverse-proxy configuration, and operational details.

## Examples

- `examples/simple` — minimal server start
- `examples/advanced` — hooks, migrations, auth, CRUD, files, realtime, and custom routes

## Performance

PocketBun `1.0.0` (both Bun JIT and Bun 1.5 ahead-of-time compiled binaries via `bun compile`) is benchmarked against PocketBase `v0.43.3` with Bun `1.5.0` and Go `1.27.5`. On the complete 150-scenario suite, PocketBun `1.0.0` is **4.55×–4.81× faster** than PocketBase at 1–4 lanes, scales cleanly to **83–84 seconds** total at 8 lanes (**2.2×–2.4× faster** than PocketBun `0.40.0` and **7.3×–12.0× faster** than PocketBase `v0.43.3`), reaches **2,070 r/s** JIT / **1,949 r/s** AOT on the 500-request Go read route (**19×–20× faster** than PocketBase), and delivers parity throughput between JIT and AOT.

[![Aggregate benchmark time and high-concurrency read throughput.](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/scaling.svg)](https://raw.githubusercontent.com/pekeler/pocketbun/master/benchmarks/results/pb_compare_20261220T183650Z_external_scaling/scaling.svg)

Click a chart to inspect exact values.

Benchmark setup:

- complete 150-scenario PocketBase project benchmark suite (`create`, `auth`, `search`, `custom`, `delete`)
- two accepted external-load runs per runtime/configuration across 1, 2, 3, 4, 6, and 8 lanes (with an automatic third tie-breaker if rounds differed by >5%; 3-lane JIT ran one tie-breaker, all other 17 configurations fell within 0.0%–4.0%, all 37 reports had zero errors); each value is the sum of the 150 per-scenario medians rather than one wall-clock suite run
- dedicated external Bun load generator; the same discarded 1,000-request warmup is applied to all three runtimes (PocketBun JIT needs it to reach JIT-optimized performance, while it does not materially affect PocketBase or PocketBun AOT)
- PocketBase uses `GOMAXPROCS=N`; PocketBun uses `--workers=N` in both JIT and `bun compile` AOT modes
- lanes 1–2, 3–4, and 6–8 ran on Hetzner CCX13, CCX23, and CCX33 Linux x64 hosts respectively
- both runtimes apply the same symmetric fix omitting `Authorization` on the two public (`deleteRule: ""`) cascade-delete scenarios so PocketBase `v0.42.0+`'s unknown-token check does not reject self-deleted user tokens with HTTP 401

In standard JIT mode, each newly started PocketBun worker compiles hot paths on its first requests before dropping to `~9.5 ms` median (`2.1×` faster than PocketBase's `20.1 ms`). Compiling ahead of time with Bun 1.5's `bun compile` cuts process startup to `/api/health` from `115.6 ms` to **`27.0 ms`** (matching Go PocketBase's `24.9 ms` across 30 cold launches on CCX23), beats PocketBase even on the very first cold `GET /go` request (`39.0 ms` vs `55.3 ms`), and settles at **`8.8 ms` median** (`2.3×` faster than PocketBase).

[![Cold-start response latency for PocketBase, PocketBun JIT, and PocketBun AOT.](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/fresh-process-route-latency.svg)](https://raw.githubusercontent.com/pekeler/pocketbun/master/benchmarks/results/pb_compare_20261220T183650Z_external_scaling/fresh-process-route-latency.svg)

Phase detail (`PocketBase / PocketBun JIT / PocketBun AOT` seconds; `#` is PocketBase `GOMAXPROCS` and PocketBun workers):

| # | Create | Authentication | Read | Custom routes/hooks | Delete |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 128.1 / 57.9 / 62.4 | 29.5 / 16.3 / 16.3 | 796.1 / 118.7 / 119.0 | 69.5 / 9.5 / 9.8 | 29.0 / 23.6 / 23.6 |
| 2 | 80.5 / 48.0 / 50.4 | 16.6 / 16.4 / 16.2 | 759.9 / 97.9 / 95.8 | 27.2 / 9.5 / 9.3 | 37.4 / 24.4 / 23.8 |
| 3 | 52.7 / 26.9 / 28.2 | 10.7 / 8.3 / 8.2 | 505.9 / 65.5 / 63.8 | 30.1 / 9.5 / 9.3 | 38.9 / 25.0 / 24.8 |
| 4 | 46.9 / 25.7 / 25.5 | 8.4 / 8.3 / 8.2 | 484.3 / 59.9 / 58.3 | 29.6 / 9.0 / 9.1 | 39.4 / 25.8 / 25.5 |
| 6 | 34.7 / 17.7 / 17.5 | 5.2 / 4.2 / 4.2 | 908.6 / 39.8 / 37.8 | 24.1 / 5.3 / 5.0 | 26.9 / 21.4 / 20.8 |
| 8 | 31.5 / 16.0 / 16.8 | 4.0 / 4.2 / 4.2 | 914.0 / 36.8 / 36.2 | 24.1 / 4.6 / 4.8 | 27.0 / 21.8 / 21.6 |

PocketBase `v0.43.3` improved over `v0.40.0` at 1–4 lanes, but regressed on high-concurrency `Read` queries at `GOMAXPROCS >= 5` due to `modernc.org/sqlite` contention. The benchmark suite itself also has [known fluctuations](https://github.com/pocketbase/benchmarks/issues/8), so treat these numbers as directional rather than absolute.

### Memory and File Transfer

Ahead-of-time compilation (`bun compile`) is the single biggest memory win for PocketBun, especially in multi-worker clusters. Measured on the same Hetzner Linux x64 hosts (1-second `/proc` `VmRSS` sampling across the full suite, plus dedicated single-process probes on CCX23):

[![Memory usage across multi-worker scaling and single-process probes.](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/memory.svg)](https://raw.githubusercontent.com/pekeler/pocketbun/master/benchmarks/results/pb_compare_20261220T183650Z_external_scaling/memory.svg)

- **Multi-worker full-suite RSS:** Across 1–8 workers (summed primary + all workers), PocketBun AOT uses **33%–39% less mean RSS** and **13%–40% less peak RSS** than JIT (`290 MiB` peak / `79 MiB` mean at 1 lane, scaling to `813 MiB` peak / `516 MiB` mean across 9 processes at 8 lanes, vs JIT's `350 → 1,345 MiB` peak / `124 → 843 MiB` mean). Under the same heavy concurrent suite, single-process PocketBase `v0.43.3` peaked at `1,909–2,007 MiB`.
- **Single-process idle RSS (CCX23):** PocketBase `33.6 MiB`, PocketBun AOT `59.0 MiB` (`-25%` vs JIT), PocketBun JIT `78.4 MiB`.
- **32-client record-list probe (10 s, CCX23):** PocketBase peaked at `85.4 MiB` (`35,432` reqs), PocketBun AOT peaked at `103.8 MiB` (`-31%` vs JIT, `50,136` reqs), PocketBun JIT peaked at `149.8 MiB` (`57,994` reqs).
- **Large uploads (64–512 MiB, CCX23):** Peak RSS delta was `9.8–19.4 MiB` for PocketBun AOT and `12.2–23.8 MiB` for PocketBun JIT versus `85.9–88.3 MiB` for PocketBase.
- **Large downloads (64 KiB–256 MiB, CCX23):** Near-zero RSS delta across all three (`≤0.7 MiB` PocketBase, `≤2.9 MiB` JIT, `≤2.4 MiB` AOT), with 4× concurrent 256 MiB downloads reaching `6,024–6,206 MiB/s` on PocketBun versus `3,969 MiB/s` on PocketBase.

The [full methodology, raw reports, memory/startup data, and checksums](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/summary.md) are committed with the repository.

## Tests

PocketBun keeps test coverage close to PocketBase and adds around 20% additional PocketBun-specific tests.

Only 2 tests didn't get ported. They are for PocketBase’s self-update command/plugin which doesn't exist in PocketBun.

All tests are passing.

## Differences

All differences to PocketBase are documented [here](https://pekeler.github.io/pocketbun/differences.html), including:

- runtime/distribution differences
- CLI defaults/path resolution differences
- async API extensions
- operational differences (thumbnails, logs, templates, SQL helpers)
- intentionally unsupported PocketBase documentation topics

## Development Setup

If you want to contribute after cloning from GitHub:

```sh
bun install
bun run upstream:sync
bun run format:fix
bun test --concurrent
bun run typecheck
bun run lint
```

Optional quick smoke test:

```sh
cd examples/simple
bun install
bun run start
```

---
![Jeans with logos.](docs/jeans.webp)
