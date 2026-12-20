# PocketBase v0.43.3 vs PocketBun 1.0.0 (JIT & AOT) Scaling Benchmark

Two external-load runs were accepted for every PocketBase, PocketBun JIT, and PocketBun AOT configuration across 1, 2, 3, 4, 6, and 8 execution lanes, with an automatic third tie-breaker rule if Round 1 and Round 2 differed by more than 5%. One configuration (`pocketbun-jit` at 3 lanes) triggered a clean 3rd tie-breaker run (37 accepted raw reports total; all other 17 configurations fell within 0.0%–4.0% round-to-round spread; zero measured errors, zero exclusions). Each value below is the aggregate of the 150 per-scenario medians, not one wall-clock suite run; lower is better except where noted. The sanitized raw reports are retained under [`raw/`](raw/).

## Method

- Bun `1.5.0`, Go `1.27.5`, PocketBase `v0.43.3`, PocketBun `1.0.0` (`5444cd8f`), upstream benchmark commit `76f3167`.
- Complete PocketBase project `create,auth,search,custom,delete` suite (150 scenarios); the same discarded 1,000-request warmup is applied to all three runtimes. PocketBun JIT needs it to reach JIT-optimized performance, while it does not materially affect PocketBase or PocketBun AOT.
- PocketBase uses `GOMAXPROCS=N` (built with `CGO_ENABLED=0`, `modernc.org/sqlite`). PocketBun uses `--workers=N` in both standard Bun JIT mode and Bun 1.5 ahead-of-time compiled (`bun compile --aot-allow-code-from-disk`) mode.
- A dedicated Hetzner CCX23 external Bun load generator drove all three application hosts via independent loadgen processes. Across 22,337 batches (19.61M total requests), it recorded **0 measured errors** (one `phase: "warmup"` startup batch on 8-worker JIT saw transient 404s right after schema import; all 37 measured reports had `0` errors across all 150 scenarios) and stayed well below CPU saturation (`vmstat` median idle `99%`, p05 idle `88%`, min idle `58%`).
- Lanes 1–2, 3–4, and 6–8 ran on dedicated Hetzner CCX13 (2 vCPU / 1 core / 8 GiB), CCX23 (4 vCPU / 2 cores / 16 GiB), and CCX33 (8 vCPU / 4 cores / 32 GiB) AMD EPYC-Milan Linux x64 hosts respectively — practical host tiers users choose at those worker counts.
- **Symmetric public cascade-delete auth patch:** Upstream `pocketbase/benchmarks` `test_delete.go` sends a random user's JWT on all 10 delete scenarios, including the two public (`deleteRule: ""`) cascade-delete scenarios (`users` and `organizations`). Starting in PocketBase `v0.42.0`, `pbRejectUnknownToken` rejects a request with HTTP `401` if its bearer token belongs to a user deleted earlier in the same concurrent batch. Both `scripts/bench_run_upstream.ts` and `scripts/bench_upstream_pocketbun/module.ts` symmetrically omit `Authorization` on those two public cascade-delete scenarios so both runtimes complete with 0 errors.

## Complete-suite aggregate

[![Aggregate benchmark time and high-concurrency read throughput.](scaling.svg)](scaling.svg)

| Workers / GOMAXPROCS | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | JIT vs PB | AOT vs PB |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1,052.1 s | 226.0 s | 231.0 s | 4.66× | 4.55× |
| 2 | 921.6 s | 196.2 s | 195.5 s | 4.70× | 4.71× |
| 3 | 638.3 s | 135.1 s | 134.3 s | 4.72× | 4.75× |
| 4 | 608.6 s | 128.6 s | 126.7 s | 4.73× | 4.80× |
| 6 | 999.5 s | 88.5 s | 85.3 s | 11.30× | 11.72× |
| 8 | 1,000.5 s | 83.3 s | 83.6 s | 12.01× | 11.96× |

> **Note on PocketBase `v0.43.3` at `GOMAXPROCS >= 5`:** Compared to PocketBase `v0.40.0` (August 2026), PocketBase `v0.43.3` improved on 1–4 lanes (`1,204.2 s → 1,052.1 s` at 1 lane, `624.1 s → 608.6 s` at 4 lanes) and continued to scale cleanly on `Create`, `Authentication`, `Custom`, and `Delete` through 8 lanes. However, at `GOMAXPROCS=6` and `8`, its `Read` phase regressed sharply (`~370 s → ~910 s`) due to concurrent SQLite contention in `modernc.org/sqlite`. Even compared against PocketBase `v0.43.3`'s best point at 4 lanes (`608.6 s`), PocketBun `1.0.0` at 8 lanes (`83.3 s` JIT / `83.6 s` AOT) is **7.3× faster**, and compared against PocketBun `0.40.0` (August 2026, `528.6 s` at 1 lane and `189.0 s` at 8 lanes), PocketBun `1.0.0` is **2.2×–2.4× faster** across all lane counts. Note that the upstream benchmark suite has [known fluctuations](https://github.com/pocketbase/benchmarks/issues/8), so treat these numbers as directional rather than absolute.

## High-concurrency subset

This subset sums the per-scenario medians for high-concurrency Go and JS routes plus `posts25k` and `posts100k` `simpleB`.

| Workers / GOMAXPROCS | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | JIT vs PB | AOT vs PB |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 31.12 s | 3.44 s | 3.58 s | 9.05× | 8.69× |
| 2 | 17.33 s | 2.89 s | 2.92 s | 5.99× | 5.94× |
| 3 | 12.63 s | 1.62 s | 1.55 s | 7.82× | 8.14× |
| 4 | 11.90 s | 1.48 s | 1.43 s | 8.03× | 8.35× |
| 6 | 12.56 s | 1.11 s | 1.15 s | 11.34× | 10.89× |
| 8 | 12.70 s | 0.99 s | 1.08 s | 12.84× | 11.76× |

## 500-request Go read route (`conc=500`)

| Workers / GOMAXPROCS | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | JIT vs PB | AOT vs PB |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 43.5 r/s | 362.2 r/s | 342.4 r/s | 8.32× | 7.87× |
| 2 | 103.9 r/s | 421.8 r/s | 420.9 r/s | 4.06× | 4.05× |
| 3 | 128.4 r/s | 828.5 r/s | 807.2 r/s | 6.45× | 6.29× |
| 4 | 137.6 r/s | 931.4 r/s | 970.4 r/s | 6.77× | 7.05× |
| 6 | 106.1 r/s | 1,781.2 r/s | 1,734.6 r/s | 16.79× | 16.35× |
| 8 | 103.5 r/s | 2,070.2 r/s | 1,948.6 r/s | 20.01× | 18.83× |

## Phase detail

Each cell is `PocketBase / PocketBun JIT / PocketBun AOT` seconds.

| Lanes | Create | Authentication | Read | Custom routes/hooks | Delete |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 128.1 / 57.9 / 62.4 | 29.5 / 16.3 / 16.3 | 796.1 / 118.7 / 119.0 | 69.5 / 9.5 / 9.8 | 29.0 / 23.6 / 23.6 |
| 2 | 80.5 / 48.0 / 50.4 | 16.6 / 16.4 / 16.2 | 759.9 / 97.9 / 95.8 | 27.2 / 9.5 / 9.3 | 37.4 / 24.4 / 23.8 |
| 3 | 52.7 / 26.9 / 28.2 | 10.7 / 8.3 / 8.2 | 505.9 / 65.5 / 63.8 | 30.1 / 9.5 / 9.3 | 38.9 / 25.0 / 24.8 |
| 4 | 46.9 / 25.7 / 25.5 | 8.4 / 8.3 / 8.2 | 484.3 / 59.9 / 58.3 | 29.6 / 9.0 / 9.1 | 39.4 / 25.8 / 25.5 |
| 6 | 34.7 / 17.7 / 17.5 | 5.2 / 4.2 / 4.2 | 908.6 / 39.8 / 37.8 | 24.1 / 5.3 / 5.0 | 26.9 / 21.4 / 20.8 |
| 8 | 31.5 / 16.0 / 16.8 | 4.0 / 4.2 / 4.2 | 914.0 / 36.8 / 36.2 | 24.1 / 4.6 / 4.8 | 27.0 / 21.8 / 21.6 |

## Memory usage: full-suite multi-worker scaling

Process `VmRSS` was sampled directly from `/proc` every 1 second across the full 150-scenario scaling runs (summing the primary process and all cluster workers for PocketBun). Values below show `peak MiB (mean MiB)`; see [`memory-scaling.csv`](memory-scaling.csv).

[![Memory usage across multi-worker scaling and single-process probes.](memory.svg)](memory.svg)

| Lanes | Processes (PB / PBU) | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | AOT vs JIT |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1 / 1 | 1,909.3 MiB* | 350.2 MiB (123.6) | 289.7 MiB (78.8) | -17% peak / -36% mean |
| 2 | 1 / 3 | 1,965.4 MiB (439.6) | 439.3 MiB (267.5) | 382.4 MiB (178.5) | -13% peak / -33% mean |
| 3 | 1 / 4 | 1,974.0 MiB* | 582.0 MiB (364.1) | 442.8 MiB (234.0) | -24% peak / -36% mean |
| 4 | 1 / 5 | 1,963.5 MiB* | 693.9 MiB (460.4) | 500.0 MiB (292.1) | -28% peak / -37% mean |
| 6 | 1 / 7 | 1,987.8 MiB (523.5) | 1,011.3 MiB (657.8) | 643.6 MiB (401.0) | -36% peak / -39% mean |
| 8 | 1 / 9 | 2,006.8 MiB (480.7) | 1,344.9 MiB (842.7) | 813.2 MiB (515.7) | -40% peak / -39% mean |

_*PocketBase lane 3 RSS was captured in a dedicated full-suite no-warmup run on CCX23 (`150/150` scenarios, `0` errors, peak `1,974.0 MiB`, no-warmup mean `708.5 MiB`); lanes 1 and 4 began RSS sampling partway through Round 2 and captured the late-suite Read/Custom peak (`~1.9–2.0 GiB`, matching lanes 2, 3, 6, and 8), so only full warmed-run PocketBase means (`439.6–523.5 MiB`) are shown in parentheses. All PocketBun JIT and AOT cells span all accepted full rounds._

## Single-process memory, file transfer, and cold start (`Hetzner CCX23`)

Measured on `Hetzner CCX23` (Linux x64) with [`memory-single-process.json`](memory-single-process.json), [`download-single-process.json`](download-single-process.json), [`startup-health.json`](startup-health.json), and [`fresh-process-route-latency.csv`](fresh-process-route-latency.csv):

[![Cold-start response latency for PocketBase, PocketBun JIT, and PocketBun AOT.](fresh-process-route-latency.svg)](fresh-process-route-latency.svg)

- **Process startup to `/api/health` (30 interleaved cold launches):** PocketBase `24.9 ms`, PocketBun AOT **`27.0 ms`** (**4.3× faster** than JIT), PocketBun JIT `115.6 ms`.
- **Fresh-process `GET /go` latency (50 sequential new-TCP requests, 4 lanes, representative Round 1):** PocketBase spiked to `55.3 ms` on request 1 then settled at `20.1 ms` median; PocketBun JIT showed brief cold-worker spikes on requests 1–4 (`52.2`, `34.3`, `36.7`, `37.2 ms`) before dropping to **`9.5 ms` median** (`9.2 ms` steady-state); PocketBun AOT was faster than PocketBase even on request 1 (**`39.0 ms`**, `32.1–40.4 ms` across 3 rounds) with smaller sibling-worker spikes (`23.4–23.8 ms`) and settled at **`8.8 ms` median** (`8.7 ms` steady-state, **2.3× faster** than PocketBase).
- **Idle RSS after warmup:** PocketBase `33.6 MiB`, PocketBun AOT **`59.0 MiB`** (`-25%` vs JIT), PocketBun JIT `78.4 MiB`.
- **32-client record-list probe (10 s):** PocketBase peaked at `85.4 MiB` (`+51.8 MiB`, `35,432` reqs), PocketBun AOT peaked at **`103.8 MiB`** (`+48.6 MiB`, `-31%` vs JIT, `50,136` reqs), PocketBun JIT peaked at `149.8 MiB` (`+73.3 MiB`, `57,994` reqs).
- **Streaming uploads (64 / 256 / 512 MiB):** Peak RSS delta was `85.9 / 88.2 / 88.3 MiB` for PocketBase (`30.8 / 84.2 / 120.3 MiB/s`), `12.2 / 19.7 / 23.8 MiB` for PocketBun JIT (`28.7 / 89.2 / 122.0 MiB/s`), and **`9.8 / 12.0 / 19.4 MiB`** for PocketBun AOT (`33.5 / 81.3 / 102.6 MiB/s`).
- **Streaming downloads (64 KiB / 64 MiB / 256 MiB, single and 4× concurrent):** Bounded RSS delta across all three runtimes (`≤0.7 MiB` PocketBase, `≤2.9 MiB` PocketBun JIT, `≤2.4 MiB` PocketBun AOT); 4× concurrent 256 MiB aggregate throughput reached `3,969 MiB/s` (PocketBase), `6,206 MiB/s` (PocketBun JIT), and `6,024 MiB/s` (PocketBun AOT).

## Integrity

- 37 accepted raw reports × 150 scenarios (12 PocketBase + 25 PocketBun including the 3-lane JIT tie-breaker), all with zero errors and zero exclusions.
- See [`SHA256SUMS`](SHA256SUMS) for all committed artifacts.
