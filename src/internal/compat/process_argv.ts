// PocketBun-only: recovers the real OS process argv for self-restarts across
// JIT, standalone `bun compile` executables, and `bun --aot-program-file` runs.

import { dlopen, FFIType, ptr } from "bun:ffi";
import { readFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const initialProcessCwd = process.cwd();
const CTL_KERN = 1;
const KERN_PROCARGS2 = 49;
const MaxProcArgsBytes = 4 * 1024 * 1024;
const MaxProcArgc = 10_000;

export type ResolveRestartArgvOptions = {
  argv?: string[];
  execArgv?: string[];
  isStandaloneExecutable?: boolean;
  nativeArgv?: string[] | null;
  env?: Record<string, string | undefined>;
  cwd?: string;
};

export function isBunfsPath(value: string | undefined): boolean {
  if (!value) {
    return false;
  }
  return value.startsWith("/$bunfs/") || /^[A-Za-z]:\\~BUN\\/.test(value);
}

export function parseNullDelimitedArgv(raw: Uint8Array): string[] | null {
  if (raw.byteLength === 0) {
    return null;
  }
  const decoder = new TextDecoder();
  const args: string[] = [];
  let start = 0;
  for (let i = 0; i < raw.byteLength; i += 1) {
    if (raw[i] === 0) {
      args.push(decoder.decode(raw.subarray(start, i)));
      start = i + 1;
    }
  }
  if (start < raw.byteLength) {
    args.push(decoder.decode(raw.subarray(start)));
  }
  return args.length > 0 ? args : null;
}

export function readNativeProcessArgv(): string[] | null {
  if (process.platform === "linux") {
    try {
      return parseNullDelimitedArgv(readFileSync("/proc/self/cmdline"));
    } catch {
      return null;
    }
  }

  if (process.platform === "darwin") {
    return readMacOSProcessArgv();
  }

  return null;
}

function readMacOSProcessArgv(): string[] | null {
  let lib: { close: () => void } | null = null;
  try {
    const opened = dlopen("libSystem.B.dylib", {
      sysctl: {
        args: [FFIType.ptr, FFIType.u32, FFIType.ptr, FFIType.ptr, FFIType.ptr, FFIType.u64],
        returns: FFIType.i32,
      },
    });
    lib = opened;
    const sysctl = opened.symbols.sysctl;

    const mib = new Int32Array([CTL_KERN, KERN_PROCARGS2, process.pid]);
    const sizeBuf = new BigUint64Array(1);
    if (sysctl(ptr(mib), 3, null, ptr(sizeBuf), null, 0) !== 0) {
      return null;
    }
    const size = Number(sizeBuf[0]);
    if (!Number.isFinite(size) || size <= 4 || size > MaxProcArgsBytes) {
      return null;
    }

    const buf = new Uint8Array(size);
    if (sysctl(ptr(mib), 3, ptr(buf), ptr(sizeBuf), null, 0) !== 0) {
      return null;
    }
    const actualSize = Number(sizeBuf[0]);
    if (!Number.isFinite(actualSize) || actualSize <= 4 || actualSize > buf.byteLength) {
      return null;
    }

    const view = new DataView(buf.buffer, buf.byteOffset, actualSize);
    const argc = view.getInt32(0, true);
    if (argc <= 0 || argc > MaxProcArgc) {
      return null;
    }

    // KERN_PROCARGS2 layout: int32 argc, NUL-terminated exec_path, NUL padding, then argc NUL-terminated argv strings.
    let offset = 4;
    while (offset < actualSize && buf[offset] !== 0) {
      offset += 1;
    }
    while (offset < actualSize && buf[offset] === 0) {
      offset += 1;
    }

    const decoder = new TextDecoder();
    const args: string[] = [];
    for (let i = 0; i < argc && offset < actualSize; i += 1) {
      const start = offset;
      while (offset < actualSize && buf[offset] !== 0) {
        offset += 1;
      }
      args.push(decoder.decode(buf.subarray(start, offset)));
      offset += 1;
    }

    return args.length === argc ? args : null;
  } catch {
    return null;
  } finally {
    lib?.close();
  }
}

export function isBunRuntimeBinary(execPath: string): boolean {
  const name = basename(execPath).toLowerCase();
  return name === "bun" || name === "bun.exe" || name === "bun-debug" || name === "bun-profile";
}

export function resolveExecutablePath(
  argv: string[] = process.argv,
  execPath: string = process.execPath,
  fallback = "pocketbun",
): string {
  const arg1 = argv[1];
  if (arg1 && !isBunfsPath(arg1)) {
    return arg1;
  }
  if (execPath && !isBunRuntimeBinary(execPath)) {
    return execPath;
  }
  return fallback;
}

function normalizeBunRestartArgs(args: string[], startIndex: number, cwd: string | null, stripBunCwd: boolean): string[] {
  const out = args.slice(0, startIndex);
  for (let i = startIndex; i < args.length; i += 1) {
    const arg = args[i]!;
    if (arg === "--") {
      out.push(...args.slice(i));
      break;
    }
    if (stripBunCwd && arg === "--cwd") {
      i += 1;
      continue;
    }
    if (stripBunCwd && arg.startsWith("--cwd=")) {
      continue;
    }
    if (cwd !== null && arg === "--aot-program-file" && i + 1 < args.length) {
      out.push(arg, resolve(cwd, args[i + 1]!));
      out.push(...args.slice(i + 2));
      break;
    }
    if (cwd !== null && arg.startsWith("--aot-program-file=")) {
      const value = arg.slice("--aot-program-file=".length);
      out.push(value ? `--aot-program-file=${resolve(cwd, value)}` : arg);
      out.push(...args.slice(i + 1));
      break;
    }
    out.push(arg);
  }
  return out;
}

export function resolveRestartArgv(execPath: string, options: ResolveRestartArgvOptions = {}): string[] | Error {
  const argv = options.argv ?? process.argv;
  const execArgv = options.execArgv ?? process.execArgv;
  const isStandalone =
    options.isStandaloneExecutable ?? Boolean((Bun as unknown as { isStandaloneExecutable?: boolean }).isStandaloneExecutable);
  const hasBunfsEntrypoint = argv.length >= 2 && isBunfsPath(argv[1]);
  const cwd = options.cwd ?? initialProcessCwd;

  if (!isStandalone && !hasBunfsEntrypoint) {
    if (argv.length === 0) {
      return [execPath];
    }
    // Bun already applied `--cwd` before running JS and syscall.execve spawns in `process.cwd()`.
    return [execPath, ...normalizeBunRestartArgs(execArgv, 0, null, true), ...argv.slice(1)];
  }

  // Compiled standalone executables and `bun --aot-program-file` both expose a virtual
  // `/$bunfs/...` script path in `process.argv[1]` and omit launcher flags from `execArgv`.
  // Recover the real OS argv so restarts preserve `--aot-program-file` and avoid passing
  // the virtual bunfs path as a user argument.
  const nativeArgv = options.nativeArgv !== undefined ? options.nativeArgv : readNativeProcessArgv();
  if (nativeArgv && nativeArgv.length > 0) {
    const resolved = normalizeBunRestartArgs(nativeArgv, 1, cwd, isBunRuntimeBinary(execPath));
    resolved[0] = execPath;
    return resolved;
  }

  const userArgs = hasBunfsEntrypoint ? argv.slice(2) : argv.slice(1);
  const configuredAotFile = (options.env ?? process.env).POCKETBUN_AOT_PROGRAM_FILE?.trim();
  if (configuredAotFile) {
    return [execPath, "--aot-program-file", resolve(cwd, configuredAotFile), ...userArgs];
  }

  if (isBunRuntimeBinary(execPath)) {
    return new Error(
      "unable to determine restart command for shared-runtime AOT process; set POCKETBUN_AOT_PROGRAM_FILE to the .aot path",
    );
  }

  return [execPath, ...userArgs];
}
