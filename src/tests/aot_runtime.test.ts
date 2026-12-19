// PocketBun-only: end-to-end verification for Bun 1.5 AOT standalone and shared-runtime modes
// (restart argv preservation, synchronous $http.send worker without re-entry, and S3 bundling).

import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const repoRoot = resolve(import.meta.dir, "../..");

async function pickPort(): Promise<number> {
  return new Promise((resolvePort, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      server.close(() => resolvePort(port));
    });
  });
}

async function waitForHealth(baseUrl: string, timeoutMs = 5000): Promise<Response> {
  const deadline = Date.now() + timeoutMs;
  let lastErr: unknown = null;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${baseUrl}/api/health`);
      if (res.ok) {
        return res;
      }
    } catch (err) {
      if ((err as { code?: string })?.code === "EPERM") {
        throw err;
      }
      lastErr = err;
    }
    await Bun.sleep(25);
  }
  throw new Error(`timed out waiting for ${baseUrl}/api/health (${String(lastErr)})`);
}

function killPidBestEffort(pid: number): void {
  if (!Number.isInteger(pid) || pid <= 1) {
    return;
  }
  try {
    process.kill(pid, "SIGTERM");
  } catch {
    // ignore already-exited processes
  }
}

describe("AOT standalone and shared-runtime integration", () => {
  let workDir = "";
  let entryPath = "";
  let standaloneBin = "";
  let sharedAotFile = "";

  beforeAll(async () => {
    workDir = mkdtempSync(join(tmpdir(), "pocketbun-aot-it-"));
    entryPath = join(workDir, "app.ts");
    const indexImport = join(repoRoot, "index.ts");

    writeFileSync(
      entryPath,
      [
        'import { appendFileSync, writeFileSync } from "node:fs";',
        `import { BaseApp, mustRegisterServerJSAsync, serveAsync } from ${JSON.stringify(indexImport)};`,
        "",
        "const logFile = process.env.PB_AOT_LOG_FILE ?? '';",
        "if (logFile) {",
        "  appendFileSync(logFile, JSON.stringify({ pid: process.pid, cwd: process.cwd(), argv: process.argv }) + '\\n');",
        "}",
        "",
        "// Guard against unexpected re-entry (e.g. if sync HTTP tried spawning process.execPath -e).",
        "if (process.argv.includes('-e')) {",
        "  process.exit(42);",
        "}",
        "",
        "const mode = process.env.PB_AOT_MODE ?? '';",
        "const dataDir = process.env.PB_AOT_DATA_DIR ?? '';",
        "const hooksDir = process.env.PB_AOT_HOOKS_DIR ?? '';",
        "const app = new BaseApp({ dataDir });",
        "if (mode === 'sync-http') {",
        "  await mustRegisterServerJSAsync(app, { hooksDir, hooksWatch: false });",
        "}",
        "app.bootstrap();",
        "",
        "if (mode === 's3') {",
        "  const dummyS3 = {",
        "    enabled: true,",
        "    bucket: 'test-bucket',",
        "    region: 'us-east-1',",
        "    endpoint: 'https://s3.example.test',",
        "    accessKey: 'test-access-key',",
        "    secret: 'test-secret-key',",
        "    forcePathStyle: true,",
        "  };",
        "  app.settings().s3 = { ...dummyS3 };",
        "  app.settings().backups.s3 = { ...dummyS3 };",
        "  const filesFs = await app.newFilesystem();",
        "  await filesFs.Close();",
        "  const backupsFs = await app.newBackupsFilesystem();",
        "  await backupsFs.Close();",
        "  await app.clearBootstrap();",
        "  console.log('S3_OK');",
        "  process.exit(0);",
        "}",
        "",
        "if (mode === 'sync-http') {",
        "  await app.clearBootstrap();",
        "  process.exit(0);",
        "}",
        "",
        "if (mode === 'restart') {",
        "  const userArgs = process.argv.slice(2);",
        "  if (userArgs.length !== 1 || userArgs[0] !== 'serve') {",
        "    console.error('unexpected user args:', JSON.stringify(userArgs));",
        "    process.exit(9);",
        "  }",
        "  const port = process.env.PB_AOT_PORT ?? '0';",
        "  const pidFile = process.env.PB_AOT_PID_FILE ?? '';",
        "  if (pidFile) {",
        "    writeFileSync(pidFile, String(process.pid));",
        "  }",
        "  if (process.env.PB_AOT_RESTARTED !== '1') {",
        "    process.env.PB_AOT_RESTARTED = '1';",
        "    const err = await app.restartAsync();",
        "    if (err) {",
        "      console.error('restartAsync failed:', err.message);",
        "      process.exit(10);",
        "    }",
        "    process.exit(0);",
        "  }",
        "  await serveAsync(app, { httpAddr: `127.0.0.1:${port}`, showStartBanner: false });",
        "}",
        "",
      ].join("\n"),
    );

    standaloneBin = join(workDir, "app-standalone");
    sharedAotFile = join(workDir, "app-shared.aot");

    const runCompile = async (label: string, args: string[]) => {
      const proc = Bun.spawn([process.execPath, "compile", ...args], {
        cwd: repoRoot,
        stdout: "ignore",
        stderr: "pipe",
      });
      const [stderr, exitCode] = await Promise.all([new Response(proc.stderr).text(), proc.exited]);
      if (exitCode !== 0) {
        throw new Error(`${label} bun compile failed: ${stderr}`);
      }
    };

    await Promise.all([
      runCompile("standalone", ["--aot-allow-code-from-disk", entryPath, "--outfile", standaloneBin]),
      runCompile("shared-runtime", [
        "--no-compile-runtime",
        "--aot-allow-code-from-disk",
        entryPath,
        "--outfile",
        sharedAotFile,
      ]),
    ]);
  }, 60_000);

  afterAll(() => {
    if (workDir) {
      rmSync(workDir, { recursive: true, force: true });
    }
  });

  it("constructs file and backup S3 filesystems inside a standalone AOT binary", () => {
    const dataDir = mkdtempSync(join(workDir, "s3-data-"));
    const result = Bun.spawnSync([standaloneBin], {
      cwd: workDir,
      env: { ...process.env, NODE_ENV: "production", PB_AOT_MODE: "s3", PB_AOT_DATA_DIR: dataDir },
    });
    expect(result.stderr.toString()).toBe("");
    expect(result.exitCode).toBe(0);
    expect(result.stdout.toString().trim()).toBe("S3_OK");
  });

  it("executes synchronous $http.send in a standalone AOT binary without re-entering the app", async () => {
    const dataDir = mkdtempSync(join(workDir, "http-data-"));
    const hooksDir = mkdtempSync(join(workDir, "http-hooks-"));
    const logFile = join(workDir, "http-entries.jsonl");
    writeFileSync(
      join(hooksDir, "sync_http.pb.js"),
      [
        "onBootstrap((e) => {",
        "  e.next();",
        "  const res = $http.send({ url: process.env.PB_AOT_TARGET_URL, method: 'GET', timeout: 5 });",
        "  console.log(JSON.stringify({ statusCode: res.statusCode, raw: res.raw }));",
        "});",
        "",
      ].join("\n"),
    );
    const targetServer = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      fetch() {
        return new Response("hello-from-loopback", { status: 200 });
      },
    });
    try {
      const proc = Bun.spawn([standaloneBin], {
        cwd: workDir,
        env: {
          ...process.env,
          NODE_ENV: "production",
          PB_AOT_MODE: "sync-http",
          PB_AOT_DATA_DIR: dataDir,
          PB_AOT_HOOKS_DIR: hooksDir,
          PB_AOT_LOG_FILE: logFile,
          PB_AOT_TARGET_URL: `http://127.0.0.1:${targetServer.port}/ping`,
        },
        stdout: "pipe",
        stderr: "pipe",
      });
      const [stdout, stderr, exitCode] = await Promise.all([
        new Response(proc.stdout).text(),
        new Response(proc.stderr).text(),
        proc.exited,
      ]);

      expect(stderr).toBe("");
      expect(exitCode).toBe(0);
      expect(JSON.parse(stdout.trim())).toEqual({ statusCode: 200, raw: "hello-from-loopback" });

      const entries = readFileSync(logFile, "utf8").trim().split("\n");
      expect(entries).toHaveLength(1);
    } finally {
      await targetServer.stop(true);
    }
  });

  async function assertRestart(label: string, cmd: string[], dataDirParent: string): Promise<void> {
    if (process.platform === "win32") {
      return;
    }

    const dataDir = mkdtempSync(join(dataDirParent, `restart-${label}-`));
    const logFile = join(workDir, `restart-${label}.jsonl`);
    const pidFile = join(workDir, `restart-${label}.pid`);
    const port = await pickPort();

    const proc = Bun.spawn(cmd, {
      cwd: workDir,
      env: {
        ...process.env,
        NODE_ENV: "production",
        PB_AOT_MODE: "restart",
        PB_AOT_DATA_DIR: dataDir,
        PB_AOT_LOG_FILE: logFile,
        PB_AOT_PID_FILE: pidFile,
        PB_AOT_PORT: String(port),
      },
      stdout: "ignore",
      stderr: "pipe",
    });

    try {
      const healthRes = await waitForHealth(`http://127.0.0.1:${port}`, 8000);
      expect(healthRes.status).toBe(200);

      const entries = readFileSync(logFile, "utf8")
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as { pid: number; cwd: string; argv: string[] });
      expect(entries).toHaveLength(2);
      expect(entries[1]!.pid).not.toBe(entries[0]!.pid);
      expect(entries[1]!.cwd).toBe(entries[0]!.cwd);
      expect(entries[1]!.argv.slice(2)).toEqual(["serve"]);
    } finally {
      proc.kill("SIGTERM");
      if (existsSync(pidFile)) {
        killPidBestEffort(Number.parseInt(readFileSync(pidFile, "utf8").trim(), 10));
      }
      await proc.exited;
    }
  }

  for (const mode of ["standalone", "shared-runtime"] as const) {
    it(`preserves launch command and serves /api/health after restartAsync() in ${mode} AOT mode`, async () => {
      const cmd =
        mode === "standalone" ? [standaloneBin, "serve"] : [process.execPath, "--aot-program-file", sharedAotFile, "serve"];
      await assertRestart(mode, cmd, workDir);
    }, 15_000);
  }

  for (const cwdStyle of ["separate", "equals"] as const) {
    it(`restarts JIT processes launched with relative --cwd (${cwdStyle}) without applying --cwd twice`, async () => {
      const relDir = `jit-cwd-${cwdStyle}`;
      const appDir = join(workDir, relDir);
      mkdirSync(appDir, { recursive: true });
      writeFileSync(join(appDir, "server.ts"), readFileSync(entryPath, "utf8"));
      const cmd =
        cwdStyle === "separate"
          ? [process.execPath, "--cwd", relDir, "./server.ts", "serve"]
          : [process.execPath, `--cwd=${relDir}`, "./server.ts", "serve"];
      await assertRestart(`jit-${cwdStyle}`, cmd, appDir);
    }, 15_000);
  }
});
