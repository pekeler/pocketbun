#### Compiling ahead of time with `bun compile`

Bun 1.5 includes an experimental ahead-of-time compiler (`bun compile`) that compiles a TypeScript/JavaScript PocketBun server into a native executable. In Linux x64 benchmarks on Bun 1.5.0 (Hetzner CCX13/CCX23/CCX33), AOT-compiled PocketBun servers cut cold-start time to first `/api/health` response by ~4.3x (`27.0 ms` vs `115.6 ms`, matching Go PocketBase's `24.9 ms`), lowered idle RSS by ~25% (`59.0` vs `78.4 MiB`), reduced peak and mean RSS under load and across 1–8 workers by ~13%–40% (`-40%` peak / `-39%` mean at 8 workers), and matched or edged out warmed-up JIT on the full 150-scenario suite.

To compile a custom entrypoint (for example `server.ts`) with the vendored Admin UI and branding assets embedded:

```sh
bun compile \
  --asset node_modules/pocketbun/vendor/pocketbase-admin-ui/dist \
  --asset node_modules/pocketbun/src/ui/admin_branding.js \
  ./server.ts --outfile ./my-pocketbun
```

If your compiled server loads external `pb_hooks` or `pb_migrations` from disk at runtime, also pass `--aot-allow-code-from-disk` and embed `--asset node_modules/pocketbun/src/plugins/jsvm/internal/types/generated/types.d.ts`.

Operational notes for production deployments:

- **Prefer standalone executables by default:** A standalone binary (~70 MB) embeds its own Bun runtime, so host Bun upgrades never break an already-deployed server. Passing `--no-compile-runtime` produces a smaller `.aot` artifact (~12 MB) run via `bun --aot-program-file ./my-pocketbun.aot`, but requires the exact same Bun version at runtime — upgrading Bun on the host will break starting or restarting an existing `.aot` release until it is recompiled. Only use `--no-compile-runtime` when Bun is pinned per release or rebuilt in lockstep with every `.aot` artifact.
- **Compile on the target OS and architecture:** `bun compile` does not cross-compile; build on the target Linux host, in a matching Linux container, or in Linux CI rather than compiling on macOS for Linux servers.
- **Do not resolve runtime directories from `import.meta.url` or `import.meta.dir`:** Inside a compiled executable, `import.meta.url` and `import.meta.dir` point to Bun's virtual `/$bunfs/root/...` filesystem rather than the directory on disk. Resolve `pb_data`, `pb_hooks`, `pb_migrations`, and `pb_public` from `process.cwd()`, CLI flags, or environment variables instead.
- **Expected harmless compiler warnings:** `bun compile` may still log `TS100151` for the optional `go-text-template` package (safe to ignore; PocketBun uses its built-in template parser unless you install it), `TS100096` for `jsvm.ts`'s `createRequire` calls when compiling without `--aot-allow-code-from-disk` (harmless if you do not load external hooks/migrations from disk), or `TS100091` for `require.cache` deletion when `--aot-allow-code-from-disk` is enabled (used for JIT hook reloads; external disk hooks still load at runtime).
