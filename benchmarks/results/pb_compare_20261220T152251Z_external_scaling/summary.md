# PocketBase v0.43.3 vs PocketBun 1.0.0 (JIT & AOT) Scaling Benchmark

Two external-load runs were accepted for every PocketBase, PocketBun JIT, and PocketBun AOT configuration across 1, 2, 3, 4, 6, and 8 execution lanes, with an automatic third tie-breaker rule if Round 1 and Round 2 differed by more than 5%. Every one of the 18 configurations fell within 0.1%–4.6% round-to-round spread (zero tie-breakers triggered, zero errors, zero exclusions). Each value below is the aggregate of the 150 per-scenario medians, not one wall-clock suite run; lower is better except where noted. The sanitized raw reports are retained under [`raw/`](raw/).

## Method

- Bun `1.5.0`, Go `1.27.5`, PocketBase `v0.43.3`, PocketBun `1.0.0` (`b93327de`), upstream benchmark commit `76f3167`.
- Complete PocketBase project `create,auth,search,custom,delete` suite (150 scenarios); the same discarded 1,000-request warmup is applied to all three runtimes. PocketBun JIT needs it to reach JIT-optimized performance, while it does not materially affect PocketBase or PocketBun AOT.
- PocketBase uses `GOMAXPROCS=N` (built with `CGO_ENABLED=0`, `modernc.org/sqlite`). PocketBun uses `--workers=N` in both standard Bun JIT mode and Bun 1.5 ahead-of-time compiled (`bun compile --aot-allow-code-from-disk`) mode.
- A dedicated Hetzner CCX23 external Bun load generator drove all three application hosts via independent loadgen processes. Across 14,483 batches (12.66M total requests), it recorded **0 errors** and stayed well below CPU saturation (`vmstat` median idle `99%`, p05 idle `88%`, min idle `58%`).
- Lanes 1–2, 3–4, and 6–8 ran on dedicated Hetzner CCX13 (2 vCPU / 1 core / 8 GiB), CCX23 (4 vCPU / 2 cores / 16 GiB), and CCX33 (8 vCPU / 4 cores / 32 GiB) AMD EPYC-Milan Linux x64 hosts respectively — practical host tiers users choose at those worker counts.
- **Symmetric public cascade-delete auth patch:** Upstream `pocketbase/benchmarks` `test_delete.go` sends a random user's JWT on all 10 delete scenarios, including the two public (`deleteRule: ""`) cascade-delete scenarios (`users` and `organizations`). Starting in PocketBase `v0.42.0`, `pbRejectUnknownToken` rejects a request with HTTP `401` if its bearer token belongs to a user deleted earlier in the same concurrent batch. Both `scripts/bench_run_upstream.ts` and `scripts/bench_upstream_pocketbun/module.ts` symmetrically omit `Authorization` on those two public cascade-delete scenarios so both runtimes complete with 0 errors.

## Complete-suite aggregate

| Workers / GOMAXPROCS | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | JIT vs PB | AOT vs PB |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1,052.1 s | 256.6 s | 261.1 s | 4.10× | 4.03× |
| 2 | 921.6 s | 216.7 s | 217.2 s | 4.25× | 4.24× |
| 3 | 638.3 s | 159.4 s | 158.1 s | 4.01× | 4.04× |
| 4 | 608.6 s | 151.3 s | 152.2 s | 4.02× | 4.00× |
| 6 | 999.5 s | 92.2 s | 97.9 s | 10.85× | 10.21× |
| 8 | 1,000.5 s | 88.3 s | 89.8 s | 11.33× | 11.14× |

> **Note on PocketBase `v0.43.3` at `GOMAXPROCS >= 5`:** Compared to PocketBase `v0.40.0` (August 2026), PocketBase `v0.43.3` improved on 1–4 lanes (`1,204.2 s → 1,052.1 s` at 1 lane, `624.1 s → 608.6 s` at 4 lanes) and continued to scale cleanly on `Create`, `Authentication`, `Custom`, and `Delete` through 8 lanes. However, at `GOMAXPROCS=6` and `8`, its `Read` phase regressed sharply (`~370 s → ~910 s`) due to concurrent SQLite contention in `modernc.org/sqlite`. Even compared against PocketBase `v0.43.3`'s best point at 4 lanes (`608.6 s`), PocketBun `1.0.0` at 8 lanes (`88.3 s` JIT / `89.8 s` AOT) is **6.8×–6.9× faster**, and compared against PocketBun `0.40.0` (August 2026, `528.6 s` at 1 lane and `189.0 s` at 8 lanes), PocketBun `1.0.0` is **1.9×–2.2× faster** across all lane counts.

## High-concurrency subset

This subset sums the per-scenario medians for high-concurrency Go and JS routes plus `posts25k` and `posts100k` `simpleB`.

| Workers / GOMAXPROCS | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | JIT vs PB | AOT vs PB |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 31.12 s | 13.55 s | 13.42 s | 2.30× | 2.32× |
| 2 | 17.33 s | 9.81 s | 9.48 s | 1.77× | 1.83× |
| 3 | 12.63 s | 5.81 s | 5.03 s | 2.17× | 2.51× |
| 4 | 11.90 s | 4.49 s | 4.57 s | 2.65× | 2.61× |
| 6 | 12.56 s | 3.03 s | 3.08 s | 4.14× | 4.08× |
| 8 | 12.70 s | 2.17 s | 2.23 s | 5.85× | 5.69× |

## 500-request Go read route (`conc=500`)

| Workers / GOMAXPROCS | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | JIT vs PB | AOT vs PB |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 43.5 r/s | 76.4 r/s | 78.1 r/s | 1.76× | 1.80× |
| 2 | 103.9 r/s | 106.2 r/s | 111.6 r/s | 1.02× | 1.07× |
| 3 | 128.4 r/s | 175.0 r/s | 222.2 r/s | 1.36× | 1.73× |
| 4 | 137.6 r/s | 243.4 r/s | 231.9 r/s | 1.77× | 1.69× |
| 6 | 106.1 r/s | 425.9 r/s | 439.1 r/s | 4.01× | 4.14× |
| 8 | 103.5 r/s | 624.3 r/s | 572.4 r/s | 6.03× | 5.53× |

## Phase detail

Each cell is `PocketBase / PocketBun JIT / PocketBun AOT` seconds.

| Lanes | Create | Authentication | Read | Custom routes/hooks | Delete |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 128.1 / 58.4 / 62.4 | 29.5 / 16.3 / 16.3 | 796.1 / 118.1 / 119.3 | 69.5 / 40.2 / 39.5 | 29.0 / 23.7 / 23.6 |
| 2 | 80.5 / 48.0 / 50.8 | 16.6 / 16.3 / 16.2 | 759.9 / 96.5 / 95.4 | 27.2 / 31.3 / 30.5 | 37.4 / 24.6 / 24.2 |
| 3 | 52.7 / 27.1 / 28.3 | 10.7 / 8.3 / 8.3 | 505.9 / 66.8 / 64.3 | 30.1 / 31.7 / 31.3 | 38.9 / 25.5 / 25.9 |
| 4 | 46.9 / 26.0 / 26.1 | 8.4 / 8.3 / 8.3 | 484.3 / 60.6 / 62.0 | 29.6 / 30.3 / 29.2 | 39.4 / 26.1 / 26.7 |
| 6 | 34.7 / 16.2 / 15.0 | 5.2 / 4.2 / 4.2 | 908.6 / 35.3 / 42.3 | 24.1 / 15.7 / 15.2 | 26.9 / 20.8 / 21.2 |
| 8 | 31.5 / 17.2 / 17.1 | 4.0 / 4.2 / 4.1 | 914.0 / 33.9 / 33.9 | 24.1 / 11.6 / 13.2 | 27.0 / 21.4 / 21.5 |

## Memory usage: full-suite multi-worker scaling

Process `VmRSS` was sampled directly from `/proc` every 1 second across the full 150-scenario scaling runs (summing the primary process and all cluster workers for PocketBun). Values below show `peak MiB (mean MiB)`; see [`memory-scaling.csv`](memory-scaling.csv) and [`memory.svg`](memory.svg).

| Lanes | Processes (PB / PBU) | PocketBase v0.43.3 | PocketBun 1.0.0 (JIT) | PocketBun 1.0.0 (AOT) | AOT vs JIT |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 1 / 1 | 1,909.3 MiB* | 295.3 MiB (123.3) | 289.9 MiB (79.3) | -2% peak / -36% mean |
| 2 | 1 / 3 | 1,965.4 MiB (439.6) | 483.4 MiB (269.6) | 393.9 MiB (177.8) | -19% peak / -34% mean |
| 3 | 1 / 4 | 1,974.0 MiB* | 578.7 MiB (360.9) | 422.7 MiB (233.1) | -27% peak / -35% mean |
| 4 | 1 / 5 | 1,963.5 MiB* | 685.6 MiB (459.4) | 509.0 MiB (294.4) | -26% peak / -36% mean |
| 6 | 1 / 7 | 1,987.8 MiB (523.5) | 998.1 MiB (655.6) | 640.2 MiB (404.1) | -36% peak / -38% mean |
| 8 | 1 / 9 | 2,006.8 MiB (480.7) | 1,291.7 MiB (838.2) | 834.8 MiB (515.5) | -35% peak / -38% mean |

_*PocketBase lane 3 RSS was captured in a dedicated full-suite no-warmup run on CCX23 (`150/150` scenarios, `0` errors, peak `1,974.0 MiB`, no-warmup mean `708.5 MiB`); lanes 1 and 4 began RSS sampling partway through Round 2 and captured the late-suite Read/Custom peak (`~1.9–2.0 GiB`, matching lanes 2, 3, 6, and 8), so only full warmed-run PocketBase means (`439.6–523.5 MiB`) are shown in parentheses. All PocketBun JIT and AOT cells span both full rounds._

## Single-process memory, file transfer, and cold start (`Hetzner CCX23`)

Measured on `Hetzner CCX23` (Linux x64, 1 worker) with [`memory-single-process.json`](memory-single-process.json), [`download-single-process.json`](download-single-process.json), [`startup-health.json`](startup-health.json), and [`fresh-process-route-latency.csv`](fresh-process-route-latency.csv):

- **Process startup to `/api/health` (30 interleaved cold launches):** PocketBase `24.9 ms`, PocketBun AOT **`27.0 ms`** (**4.3× faster** than JIT), PocketBun JIT `115.6 ms`.
- **Fresh-process `GET /go` latency (50 sequential new-TCP requests, 4 lanes, representative Round 1):** PocketBase spiked to `60.7 ms` on request 1 then settled around `20.8 ms`; PocketBun JIT showed cold-worker spikes across its 4 workers (`65.9`, `51.6`, `46.2`, `31.7 ms`) before settling around `27.6 ms`; PocketBun AOT reduced the initial worker spikes (`51.5 ms` max in Round 1; `26.1–42.1 ms` in Round 3) with steady-state `26.4 ms` (matching `CCX23` single-connection `GET /go` latency; under concurrency, 4-worker PocketBun reaches `232–243 r/s` vs PocketBase's `138 r/s`). See [`fresh-process-route-latency.svg`](fresh-process-route-latency.svg).
- **Idle RSS after warmup:** PocketBase `33.6 MiB`, PocketBun AOT **`59.0 MiB`** (`-25%` vs JIT), PocketBun JIT `78.4 MiB`.
- **32-client record-list probe (10 s):** PocketBase peaked at `85.4 MiB` (`+51.8 MiB`, `35,432` reqs), PocketBun AOT peaked at **`103.8 MiB`** (`+48.6 MiB`, `-31%` vs JIT, `50,136` reqs), PocketBun JIT peaked at `149.8 MiB` (`+73.3 MiB`, `57,994` reqs).
- **Streaming uploads (64 / 256 / 512 MiB):** Peak RSS delta was `85.9 / 88.2 / 88.3 MiB` for PocketBase (`30.8 / 84.2 / 120.3 MiB/s`), `12.2 / 19.7 / 23.8 MiB` for PocketBun JIT (`28.7 / 89.2 / 122.0 MiB/s`), and **`9.8 / 12.0 / 19.4 MiB`** for PocketBun AOT (`33.5 / 81.3 / 102.6 MiB/s`).
- **Streaming downloads (64 KiB / 64 MiB / 256 MiB, single and 4× concurrent):** Bounded RSS delta across all three runtimes (`≤0.7 MiB` PocketBase, `≤2.9 MiB` PocketBun JIT, `≤2.4 MiB` PocketBun AOT); 4× concurrent 256 MiB aggregate throughput reached `3,969 MiB/s` (PocketBase), `6,206 MiB/s` (PocketBun JIT), and `6,024 MiB/s` (PocketBun AOT).

## Integrity

- 36 accepted raw reports × 150 scenarios, all with zero errors and zero exclusions.
- Round-to-round spread stayed between `0.1%` and `4.6%` across all 18 configurations.
- See [`SHA256SUMS`](SHA256SUMS) for all committed artifacts.
