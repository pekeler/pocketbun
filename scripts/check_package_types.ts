// PocketBun-only: verifies generated package declarations from a consumer project.

import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = process.cwd();
const distIndexDts = resolve(root, "dist", "index.d.ts");
if (!(await exists(distIndexDts))) {
  throw new Error("Missing dist/index.d.ts. Run `bun run build` before checking package types.");
}

const fixtureRoot = resolve(root, ".tmp", "package-types-consumer");
const packageRoot = join(fixtureRoot, "node_modules", "pocketbun");

await rm(fixtureRoot, { recursive: true, force: true });
await mkdir(packageRoot, { recursive: true });
await cp(resolve(root, "dist"), join(packageRoot, "dist"), { recursive: true });
await cp(resolve(root, "package.json"), join(packageRoot, "package.json"));
await cp(resolve(root, "bin", "pocketbun"), join(packageRoot, "bin", "pocketbun"));

await writeFile(join(fixtureRoot, "package.json"), JSON.stringify({ type: "module", private: true }, null, 2) + "\n");
await writeFile(
  join(fixtureRoot, "tsconfig.json"),
  JSON.stringify(
    {
      compilerOptions: {
        target: "ES2022",
        module: "NodeNext",
        moduleResolution: "NodeNext",
        strict: true,
        noEmit: true,
        types: ["bun"],
      },
      include: ["index.ts"],
    },
    null,
    2,
  ) + "\n",
);
await writeFile(
  join(fixtureRoot, "index.ts"),
  [
    'import { version, pocketbaseVersion, BaseApp, PocketBase, Record, TextField, NumberField, BoolField, URLField, EmailField, EditorField, PasswordField, DateField, AutodateField, JSONField, RelationField, SelectField, FileField, GeoPointField, bindCore, type CoreBindings, Collection, newCollection, newBaseCollection, newAuthCollection, newViewCollection, serveAsync, type CollectionInit, type PocketBaseConfig } from "pocketbun";',
    "",
    "const versions: string[] = [version, pocketbaseVersion];",
    "const config: PocketBaseConfig = { DefaultDev: true };",
    "const pb = new PocketBase(config);",
    "const app = new BaseApp({ dataDir: 'pb_data' });",
    "const collectionConfig: CollectionInit = { name: 'media', type: 'base' };",
    "const collections: Collection[] = [new Collection(collectionConfig), newCollection('base', 'media'), newBaseCollection('media'), newAuthCollection('members'), newViewCollection('stats')];",
    "collections[0]!.fields.addMarshaledJSON(JSON.stringify([{ name: 'title', type: 'text', required: true }]));",
    "void app.save(collections[0]!);",
    "const title: TextField = new TextField({ name: 'title', required: true, max: 255 });",
    "title.max = 512;",
    "title.setHidden(true);",
    "const hidden: boolean = title.getHidden();",
    "void hidden;",
    "const view = new Collection({ name: 'titles', type: 'view', viewQuery: 'SELECT id, title FROM media' });",
    "const auth = new Collection({ name: 'members', type: 'auth', passwordAuth: { enabled: true } });",
    "void [view, auth];",
    "collections[0]!.fields.add(title, new NumberField({ name: 'year', onlyInt: true }), new AutodateField({ name: 'created', onCreate: true }));",
    "const record = new Record(collections[0]!, { title: 'Example' });",
    "record.set('year', 2026);",
    "void app.save(record);",
    "const scanned: void = record.postScan();",
    "const original: Record = record.original();",
    "const savedTitle: string = app.findRecordById('media', record.id).original().getString('title');",
    "void [scanned, original, savedTitle];",
    "app.onRecordEnrich('media').bindFunc((e) => {",
    "  const isSuperuser: boolean | undefined = e.requestInfo?.clone().hasSuperuserAuth();",
    "  const title: string | undefined = e.record?.getString('title');",
    "  void [isSuperuser, title];",
    "  return e.next();",
    "});",
    "const core: CoreBindings = bindCore({});",
    "core.newBaseCollection('bound').fields.add(new core.TextField({ name: 'title', max: 255 }));",
    "const bound = new core.Record(collections[0]!);",
    "bound.set('title', 'Bound');",
    "const retained = bindCore({ label: 'existing' });",
    "const label: string = retained.label;",
    "void label;",
    "void [new BoolField({ required: true }), new URLField({ onlyDomains: ['example.com'] }), new EmailField({ exceptDomains: ['example.com'] }), new EditorField({ maxSize: 1024 }), new PasswordField({ min: 8 }), new DateField({ name: 'date' }), new JSONField({ maxSize: 1024 }), new RelationField({ collectionId: 'collection', maxSelect: 1 }), new SelectField({ values: ['one'], maxSelect: 1 }), new FileField({ mimeTypes: ['image/png'], maxSize: 1024 }), new GeoPointField({ required: true })];",
    "// @ts-expect-error field options must retain their value types",
    "new TextField({ max: 'invalid' });",
    "// @ts-expect-error constructor options cannot overwrite field methods",
    "new NumberField({ Type: () => 'text' });",
    "// @ts-expect-error bound constructors also reject invalid options",
    "new core.AutodateField({ onCreate: 'invalid' });",
    "void serveAsync(app, { httpAddr: '127.0.0.1:0' });",
    "void pb;",
    "",
  ].join("\n"),
);

const proc = Bun.spawn({
  cmd: ["bun", "check", "--no-script", "-p", join(fixtureRoot, "tsconfig.json")],
  cwd: root,
  stdout: "inherit",
  stderr: "inherit",
});

const exitCode = await proc.exited;
if (exitCode !== 0) {
  process.exit(exitCode ?? 1);
}

// Verify runtime smoke checks against the packed dist/ layout (without repo src/ beside it).
await writeFile(
  join(fixtureRoot, "smoke_s3.ts"),
  [
    'import { mkdtempSync, rmSync } from "node:fs";',
    'import { tmpdir } from "node:os";',
    'import { join } from "node:path";',
    'import { BaseApp } from "pocketbun";',
    "",
    'const dataDir = mkdtempSync(join(tmpdir(), "pocketbun-packed-s3-"));',
    "const app = new BaseApp({ dataDir });",
    "try {",
    "  app.bootstrap();",
    "  const settings = app.settings();",
    "  const dummyS3 = {",
    "    enabled: true,",
    '    bucket: "test-bucket",',
    '    region: "us-east-1",',
    '    endpoint: "https://s3.example.test",',
    '    accessKey: "test-access-key",',
    '    secret: "test-secret-key",',
    "    forcePathStyle: true,",
    "  };",
    "  settings.s3 = { ...dummyS3 };",
    "  settings.backups.s3 = { ...dummyS3 };",
    "  const filesFs = await app.newFilesystem();",
    "  await filesFs.Close();",
    "  const backupsFs = await app.newBackupsFilesystem();",
    "  await backupsFs.Close();",
    "} finally {",
    "  await app.clearBootstrap();",
    "  rmSync(dataDir, { recursive: true, force: true });",
    "}",
    "process.exit(0);",
    "",
  ].join("\n"),
);

const smokeProc = Bun.spawn({
  cmd: ["bun", "run", join(fixtureRoot, "smoke_s3.ts")],
  cwd: fixtureRoot,
  stdout: "inherit",
  stderr: "inherit",
});

const smokeExitCode = await smokeProc.exited;
if (smokeExitCode !== 0) {
  process.exit(smokeExitCode ?? 1);
}

// Verify single-file rebundled consumer (no sibling sync_fetch_worker.js) and prompt broken-worker failure.
const makeHookSmoke = (hookCode: string) => `
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BaseApp, mustRegisterServerJSAsync } from "pocketbun";
const dataDir = mkdtempSync(join(tmpdir(), "pb-smoke-d-"));
const hooksDir = mkdtempSync(join(tmpdir(), "pb-smoke-h-"));
writeFileSync(join(hooksDir, "hook.pb.js"), ${JSON.stringify(hookCode)});
const app = new BaseApp({ dataDir });
try {
  await mustRegisterServerJSAsync(app, { hooksDir, hooksWatch: false });
  app.bootstrap();
} finally {
  await app.clearBootstrap();
  rmSync(dataDir, { recursive: true, force: true });
  rmSync(hooksDir, { recursive: true, force: true });
}
process.exit(0);
`;

async function runChecked(cmd: string[], cwd: string, env = process.env): Promise<{ stdout: string; elapsedMs: number }> {
  const started = Date.now();
  const proc = Bun.spawn({ cmd, cwd, env, stdout: "pipe", stderr: "pipe" });
  const [stdout, stderr, code] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ]);
  if (code !== 0 || stderr.trim() !== "") {
    throw new Error(`command ${cmd.join(" ")} failed (code=${code}): ${stderr}`);
  }
  return { stdout: stdout.trim(), elapsedMs: Date.now() - started };
}

// The CLI and package exports must agree even without the source tree or tag file.
const pkg = (await Bun.file(join(root, "package.json")).json()) as { version: string };
const tag = (await Bun.file(join(root, "pocketbase_tag.txt")).text()).trim();
const expectedVersion = `pocketbun ${process.env.POCKETBUN_VERSION || pkg.version} (PocketBase ${tag})`;
const cli = await runChecked(["bun", join(packageRoot, "bin", "pocketbun"), "--version"], fixtureRoot);
const api = await runChecked(
  [
    "bun",
    "-e",
    'import { version, pocketbaseVersion } from "pocketbun"; console.log(`pocketbun ${version} (PocketBase v${pocketbaseVersion})`);',
  ],
  fixtureRoot,
);
if (cli.stdout !== expectedVersion || api.stdout !== expectedVersion) {
  throw new Error(`Expected ${expectedVersion}, got CLI ${cli.stdout} and API ${api.stdout}.`);
}

const rebundledDir = join(fixtureRoot, "rebundled-http");
await mkdir(rebundledDir, { recursive: true });
const rebundledEntry = join(fixtureRoot, "smoke_rebundled_http.ts");
const rebundledOut = join(rebundledDir, "consumer.js");
await writeFile(
  rebundledEntry,
  makeHookSmoke(
    `onBootstrap((e) => { e.next(); const r = $http.send({ url: process.env.PB_TEST_URL, method: "GET", timeout: 5 }); console.log(JSON.stringify({ statusCode: r.statusCode, raw: r.raw })); });`,
  ),
);
await runChecked(["bun", "build", rebundledEntry, "--target", "bun", "--outfile", rebundledOut], fixtureRoot);

const targetServer = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response("rebundled-ok") });
try {
  // Also place a stale/broken sibling worker beside consumer.js to verify JIT ignores stray siblings.
  await writeFile(join(rebundledDir, "sync_fetch_worker.js"), 'throw new Error("stale sibling worker");\n');
  const res = await runChecked(["bun", "run", rebundledOut], rebundledDir, {
    ...process.env,
    PB_TEST_URL: `http://127.0.0.1:${targetServer.port}/ping`,
  });
  const parsed = JSON.parse(res.stdout) as { statusCode?: number; raw?: string };
  if (parsed.statusCode !== 200 || parsed.raw !== "rebundled-ok" || res.elapsedMs > 3000) {
    throw new Error(`unexpected rebundled $http.send result (${res.elapsedMs}ms): ${res.stdout}`);
  }
} finally {
  await targetServer.stop(true);
}

async function exists(path: string): Promise<boolean> {
  try {
    await Bun.file(path).bytes();
    return true;
  } catch {
    return false;
  }
}
