#### Compiling ahead of time with `bun compile`

Bun 1.5 includes an experimental ahead-of-time compiler (`bun compile`) that compiles a TypeScript/JavaScript PocketBun server into a native executable. In Linux x64 benchmarks on Bun 1.5.0 (Hetzner CCX13/CCX23/CCX33), AOT-compiled PocketBun servers cut cold-start time to first `/api/health` response by ~4.3x (`27.0 ms` vs `115.6 ms`, matching Go PocketBase's `24.9 ms`), lowered idle RSS by ~25% (`59.0` vs `78.4 MiB`), reduced peak and mean RSS under load and across 2–8 workers by ~19%–38%, and stayed within ~0.2%–2% of warmed-up JIT on the full 150-scenario suite.

To compile a custom entrypoint (for example `server.ts`) with the vendored Admin UI and branding assets embedded:

```sh
bun compile \
  --asset node_modules/pocketbun/vendor/pocketbase-admin-ui/dist \
  --asset node_modules/pocketbun/src/ui/admin_branding.js \
  --asset node_modules/pocketbun/package.json \
  ./server.ts --outfile ./my-pocketbun
```

If your compiled server loads external `pb_hooks` or `pb_migrations` from disk at runtime, also pass `--aot-allow-code-from-disk` and embed `--asset node_modules/pocketbun/src/plugins/jsvm/internal/types/generated/types.d.ts`. To share one Bun runtime across multiple compiled servers on the same host (for a ~12 MB `.aot` artifact instead of a ~70 MB standalone binary), pass `--no-compile-runtime` and run with `bun --aot-program-file ./my-pocketbun.aot` using the same Bun version.
