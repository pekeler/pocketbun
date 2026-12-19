// PocketBun-only: unit tests for restart argv resolution across JIT and AOT modes.

import { describe, expect, it } from "bun:test";
import { parseNullDelimitedArgv, readNativeProcessArgv, resolveRestartArgv } from "./process_argv.ts";

describe("process_argv restart resolution", () => {
  it("preserves script path and execArgv in JIT mode", () => {
    const argv = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/app/server.ts", "serve", "--http=127.0.0.1:8090"],
      execArgv: ["--smol"],
      isStandaloneExecutable: false,
      nativeArgv: null,
    });

    expect(argv).toEqual(["/usr/local/bin/bun", "--smol", "/app/server.ts", "serve", "--http=127.0.0.1:8090"]);
  });

  it("drops virtual bunfs entrypoint for standalone executables", () => {
    const fromNative = resolveRestartArgv("/opt/app/my-pocketbun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve", "--http=127.0.0.1:8090"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: ["./my-pocketbun", "serve", "--http=127.0.0.1:8090"],
      cwd: "/opt/app",
    });
    expect(fromNative).toEqual(["/opt/app/my-pocketbun", "serve", "--http=127.0.0.1:8090"]);

    const fromFallback = resolveRestartArgv("/opt/app/my-pocketbun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve", "--http=127.0.0.1:8090"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: null,
      env: {},
    });
    expect(fromFallback).toEqual(["/opt/app/my-pocketbun", "serve", "--http=127.0.0.1:8090"]);
  });

  it("preserves and resolves --aot-program-file in shared-runtime AOT mode", () => {
    const twoArg = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: ["bun", "--aot-program-file", "./server.aot", "serve"],
      cwd: "/srv/app",
    });
    expect(twoArg).toEqual(["/usr/local/bin/bun", "--aot-program-file", "/srv/app/server.aot", "serve"]);

    const eqArg = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: ["bun", "--aot-program-file=./server.aot", "serve"],
      cwd: "/srv/app",
    });
    expect(eqArg).toEqual(["/usr/local/bin/bun", "--aot-program-file=/srv/app/server.aot", "serve"]);

    const envFallback = resolveRestartArgv("/usr/local/bin/bun", {
      argv: ["bun", "/$bunfs/root/server.ts", "serve"],
      execArgv: [],
      isStandaloneExecutable: true,
      nativeArgv: null,
      env: { POCKETBUN_AOT_PROGRAM_FILE: "./server.aot" },
      cwd: "/srv/app",
    });
    expect(envFallback).toEqual(["/usr/local/bin/bun", "--aot-program-file", "/srv/app/server.aot", "serve"]);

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
});
