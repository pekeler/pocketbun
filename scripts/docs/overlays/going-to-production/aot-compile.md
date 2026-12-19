#### Compiling ahead of time with `bun compile`

Bun 1.5 includes an experimental ahead-of-time compiler (`bun compile`) that compiles a TypeScript/JavaScript PocketBun server into a native executable. In local measurements on Bun 1.5.0, AOT-compiled PocketBun servers cut cold-start time to first `/api/health` response by roughly 3x, lowered idle RSS by ~40% and peak load RSS by ~65%–70%, and stayed within a few percent of (or faster than) Bun's warmed-up JIT on read/write/delete throughput.

To compile a custom entrypoint (for example `server.ts`) with the vendored Admin UI and branding assets embedded:

```sh
bun compile \
  --asset node_modules/pocketbun/vendor/pocketbase-admin-ui/dist \
  --asset node_modules/pocketbun/src/ui/admin_branding.js \
  --asset node_modules/pocketbun/package.json \
  ./server.ts --outfile ./my-pocketbun
```

If your compiled server loads external `pb_hooks` or `pb_migrations` from disk at runtime, also pass `--aot-allow-code-from-disk` and embed `--asset node_modules/pocketbun/src/plugins/jsvm/internal/types/generated/types.d.ts`. To share one Bun runtime across multiple compiled servers on the same host (for a ~12 MB `.aot` artifact instead of a ~70 MB standalone binary), pass `--no-compile-runtime` and run with `bun --aot-program-file ./my-pocketbun.aot` using the same Bun version.
