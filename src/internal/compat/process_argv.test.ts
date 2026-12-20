// PocketBun-only: unit tests for restart argv resolution across JIT and AOT modes.

import { describe, expect, it } from "bun:test";
import { resolve } from "node:path";
import { parseNullDelimitedArgv, readNativeProcessArgv, resolveExecutablePath, resolveRestartArgv } from "./process_argv.ts";

describe("process_argv restart resolution", () => {
  it("preserves script path and execArgv in JIT mode while stripping consumed Bun --cwd flags", () => {
    const argv = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/app/server.ts", "serve", "--http=127.0.0.1:8090"],
      execArgv: ["--smol"],
      isStandaloneExecutable: false,
      nativeArgv: null,
    });

    expect(argv).toEqual(["/usr/local/bin/bun", "--smol", "/app/server.ts", "serve", "--http=127.0.0.1:8090"]);

    const twoArgCwd = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/parent/app/server.ts", "serve", "--cwd", "user-arg"],
      execArgv: ["--cwd", "app", "--smol"],
      isStandaloneExecutable: false,
      nativeArgv: null,
    });
    expect(twoArgCwd).toEqual(["/usr/local/bin/bun", "--smol", "/parent/app/server.ts", "serve", "--cwd", "user-arg"]);

    const eqArgCwd = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/parent/app/server.ts", "serve", "--cwd=user-arg"],
      execArgv: ["--smol", "--cwd=app"],
      isStandaloneExecutable: false,
      nativeArgv: null,
    });
    expect(eqArgCwd).toEqual(["/usr/local/bin/bun", "--smol", "/parent/app/server.ts", "serve", "--cwd=user-arg"]);
  });

  it("drops virtual bunfs entrypoint for standalone executables and preserves user --cwd args", () => {
    const fromNative = resolveRestartArgv("/opt/app/my-pocketbun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve", "--http=127.0.0.1:8090"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: ["./my-pocketbun", "serve", "--cwd", "user-arg", "--http=127.0.0.1:8090"],
      cwd: "/opt/app",
    });
    expect(fromNative).toEqual(["/opt/app/my-pocketbun", "serve", "--cwd", "user-arg", "--http=127.0.0.1:8090"]);

    const fromFallback = resolveRestartArgv("/opt/app/my-pocketbun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve", "--http=127.0.0.1:8090"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: null,
      env: {},
    });
    expect(fromFallback).toEqual(["/opt/app/my-pocketbun", "serve", "--http=127.0.0.1:8090"]);
  });

  it("preserves and resolves --aot-program-file in shared-runtime AOT mode while stripping consumed Bun --cwd", () => {
    const expectedAot = resolve("/srv/app", "./server.aot");
    const twoArg = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: ["bun", "--cwd", "app", "--aot-program-file", "./server.aot", "serve", "--cwd", "user-arg"],
      cwd: "/srv/app",
    });
    expect(twoArg).toEqual(["/usr/local/bin/bun", "--aot-program-file", expectedAot, "serve", "--cwd", "user-arg"]);

    const eqArg = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: ["bun", "--cwd=app", "--aot-program-file=./server.aot", "serve"],
      cwd: "/srv/app",
    });
    expect(eqArg).toEqual(["/usr/local/bin/bun", `--aot-program-file=${expectedAot}`, "serve"]);

    const envFallback = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: null,
      env: { POCKETBUN_AOT_PROGRAM_FILE: "./server.aot" },
      cwd: "/srv/app",
    });
    expect(envFallback).toEqual(["/usr/local/bin/bun", "--aot-program-file", expectedAot, "serve"]);

    const errorFallback = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: null,
      env: {},
    });
    expect(errorFallback).toBeInstanceOf(Error);
  });

  it("parses NUL-delimited Linux cmdline buffers and reads native argv on supported platforms", () => {
    expect(parseNullDelimitedArgv(new TextEncoder().encode("bun\0--aot-program-file\0./a.aot\0serve\0"))).toEqual([
      "bun",
      "--aot-program-file",
      "./a.aot",
      "serve",
    ]);

    if (process.platform === "darwin" || process.platform === "linux") {
      const native = readNativeProcessArgv();
      expect(Array.isArray(native)).toBe(true);
      expect(native!.length).toBeGreaterThan(0);
    }
  });

  it("resolveExecutablePath prefers non-bunfs script paths and standalone execPath", () => {
    expect(resolveExecutablePath(["bun", "/app/server.ts"], "/usr/local/bin/bun")).toBe("/app/server.ts");
    expect(resolveExecutablePath(["bun", "/$bunfs/root/start.ts"], "/opt/app/my-pocketbun")).toBe("/opt/app/my-pocketbun");
    expect(resolveExecutablePath(["bun", "/$bunfs/root/start.ts"], "/usr/local/bin/bun")).toBe("pocketbun");
  });
});
