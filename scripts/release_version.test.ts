// PocketBun-only: test release preparation without Git or network access.

import { expect, test } from "bun:test";
import { join } from "node:path";
import { newTempDir } from "../src/tests/fs.ts";
import { validateReleaseVersion } from "./release_version.ts";

const script = join(import.meta.dir, "release_version.ts");
const starter = "create-pocketbun/template/simple/package.json";
const history = "## 1.0.0 - 2026-01-01\n\n- Previous release.\n";

function prepare(cwd: string, version: string) {
  return Bun.spawnSync([process.execPath, script, version], { cwd });
}

test("PocketBun releases require a plain X.Y.Z version", () => {
  expect(() => validateReleaseVersion("1.0.0")).not.toThrow();
  for (const invalid of [
    "",
    "0.43.3",
    "0.43.3-pocketbun.1",
    "v1.0.0",
    "1.01.0",
    "1.0",
    "1.0.0-beta.1",
    "1.0.0-rc.1",
    "1.0.0+build",
  ]) {
    expect(() => validateReleaseVersion(invalid)).toThrow("Invalid PocketBun version");
  }
});

test("a major release updates the starter and retries preserve the original notes", async () => {
  await using temp = await newTempDir("pocketbun-release-");
  const file = (name: string) => Bun.file(join(temp.path, name));
  const pending = "# Changelog\n\n## Unreleased\n\n- New major.\n\n" + history;
  await Bun.write(file("package.json"), JSON.stringify({ version: "1.0.0" }));
  await Bun.write(file("CHANGELOG.md"), pending);
  const template = JSON.stringify({ dependencies: { pocketbun: "^1.0.0" } });
  await Bun.write(file(starter), template);

  expect(prepare(temp.path, "2.0.0").exitCode).toBe(0);
  const dated = await file("CHANGELOG.md").text();
  expect(dated.replace(/## 2\.0\.0 - \d{4}-\d{2}-\d{2}/, "## Unreleased")).toBe(pending);
  expect(dated).not.toContain("## Unreleased");
  expect(await file(starter).json()).toEqual({ dependencies: { pocketbun: "^2.0.0" } });
  const original = dated.replace(/## 2\.0\.0 - \d{4}-\d{2}-\d{2}/, "## 2.0.0 - 2026-02-01");
  await Bun.write(file("CHANGELOG.md"), original);
  expect(prepare(temp.path, "2.0.0").exitCode).toBe(0);
  expect(prepare(temp.path, "1.9.9").stderr.toString()).toContain("Refusing to downgrade");
  expect(await file("package.json").json()).toEqual({ version: "2.0.0" });
  expect(await file("CHANGELOG.md").text()).toBe(original);
});

test("a compatible release preserves the starter's minimum version", async () => {
  await using temp = await newTempDir("pocketbun-release-");
  await Bun.write(join(temp.path, "package.json"), JSON.stringify({ version: "1.0.0" }));
  await Bun.write(join(temp.path, "CHANGELOG.md"), "## Unreleased\n\n- Feature.\n\n" + history);
  const template = JSON.stringify({ dependencies: { pocketbun: "^1.0.0" } });
  await Bun.write(join(temp.path, starter), template);

  expect(prepare(temp.path, "1.1.0").exitCode).toBe(0);
  expect(await Bun.file(join(temp.path, starter)).text()).toBe(template);
});

test("missing, empty or duplicate pending notes block release preparation", async () => {
  await using temp = await newTempDir("pocketbun-notes-");
  const pkg = join(temp.path, "package.json");
  await Bun.write(pkg, JSON.stringify({ version: "1.0.0" }));
  for (const notes of ["", "## Unreleased\n\n", "## Unreleased\n- One\n## Unreleased\n- Two\n"]) {
    await Bun.write(join(temp.path, "CHANGELOG.md"), notes + history);
    expect(prepare(temp.path, "1.0.1").stderr.toString()).toContain("one non-empty CHANGELOG.md section");
  }
  expect(await Bun.file(pkg).json()).toEqual({ version: "1.0.0" });
});
