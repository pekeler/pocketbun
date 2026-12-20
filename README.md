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

On the full 150-scenario PocketBase benchmark suite, PocketBun `1.0.0` is **4.6×–4.8× faster** than PocketBase `v0.43.3` at 1–4 lanes and scales down to **83 seconds** at 8 lanes (**2.3× faster** than PocketBun `0.40.0` and **7.3× faster** than PocketBase’s best result). High-concurrency reads reach **~2,000 r/s** (up to **20× faster**), with JIT and AOT (`bun compile`) delivering nearly identical throughput.

[![Aggregate benchmark time and high-concurrency read throughput.](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/scaling.svg)](https://raw.githubusercontent.com/pekeler/pocketbun/master/benchmarks/results/pb_compare_20261220T183650Z_external_scaling/scaling.svg)

In JIT mode, newly started workers warm up on their first requests before settling at **`9.5 ms` median** (`2.1×` faster than PocketBase). Compiling ahead of time with Bun 1.5’s `bun compile` cuts cold startup to `/api/health` from `115.6 ms` to **`27.0 ms`** (matching Go PocketBase’s `24.9 ms`), beats PocketBase even on request #1 (`39.0 ms` vs `55.3 ms`), and settles at **`8.8 ms` median** (`2.3×` faster).

[![Cold-start response latency for PocketBase, PocketBun JIT, and PocketBun AOT.](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/fresh-process-route-latency.svg)](https://raw.githubusercontent.com/pekeler/pocketbun/master/benchmarks/results/pb_compare_20261220T183650Z_external_scaling/fresh-process-route-latency.svg)

Ahead-of-time compilation is also PocketBun’s biggest memory win: across 1–8 workers, AOT uses **up to 40% less RSS** than JIT (`290 → 813 MiB` peak vs `350 → 1,345 MiB` JIT and `~1.9–2.0 GiB` single-process PocketBase) and **25% less idle RSS** (`59.0` vs `78.4 MiB`). Streaming uploads and downloads stay bounded in memory, with 4× concurrent 256 MiB downloads reaching **~6 GiB/s**.

[![Memory usage across multi-worker scaling and single-process probes.](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/memory.svg)](https://raw.githubusercontent.com/pekeler/pocketbun/master/benchmarks/results/pb_compare_20261220T183650Z_external_scaling/memory.svg)

Click any chart to inspect exact values. Treat these numbers as directional (the upstream suite has [known fluctuations](https://github.com/pocketbase/benchmarks/issues/8), and PocketBase `v0.43.3` regresses on high-concurrency reads at `GOMAXPROCS >= 5`). See the [full benchmark report](benchmarks/results/pb_compare_20261220T183650Z_external_scaling/summary.md) for methodology, phase breakdowns, single-process probes, raw reports, and checksums.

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
