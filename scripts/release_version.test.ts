// PocketBun-only: test candidate and stable release preparation without Git or network access.

import { expect, test } from "bun:test";
import { join } from "node:path";
import { newTempDir } from "../src/tests/fs.ts";
import { parseReleaseVersion } from "./release_version.ts";

const script = join(import.meta.dir, "release_version.ts");
const starter = "create-pocketbun/template/simple/package.json";
const history = "## 1.0.0 - 2026-01-01\n\n- Previous release.\n";

function prepare(cwd: string, version: string) {
  return Bun.spawnSync([process.execPath, script, version], { cwd });
}

test("only stable versions and numbered candidates are valid PocketBun releases", () => {
  expect(parseReleaseVersion("1.0.0").candidate).toBe(false);
  expect(parseReleaseVersion("1.0.0-rc.12").candidate).toBe(true);
  for (const invalid of ["", "0.43.3-pocketbun.1", "v1.0.0", "1.01.0", "1.0", "1.0.0-beta.1", "1.0.0-rc.0", "1.0.0-rc.01"]) {
    expect(() => parseReleaseVersion(invalid)).toThrow("Invalid PocketBun version");
  }
});

test("candidates preserve pending notes and the starter until the stable release", async () => {
  await using temp = await newTempDir("pocketbun-release-");
  const file = (name: string) => Bun.file(join(temp.path, name));
  const pending = "# Changelog\n\n## Unreleased\n\n- New major.\n\n" + history;
  await Bun.write(file("package.json"), JSON.stringify({ version: "1.0.0" }));
  await Bun.write(file("CHANGELOG.md"), pending);
  const template = JSON.stringify({ dependencies: { pocketbun: "^1.0.0" } });
  await Bun.write(file(starter), template);

  for (const version of ["2.0.0-rc.1", "2.0.0-rc.2"]) {
    expect(prepare(temp.path, version).exitCode).toBe(0);
    expect(await file("package.json").json()).toEqual({ version });
    expect(await file("CHANGELOG.md").text()).toBe(pending);
    expect(await file(starter).text()).toBe(template);
  }

  expect(prepare(temp.path, "2.0.0").exitCode).toBe(0);
  const dated = await file("CHANGELOG.md").text();
  expect(dated.replace(/## 2\.0\.0 - \d{4}-\d{2}-\d{2}/, "## Unreleased")).toBe(pending);
  expect(dated).not.toContain("## Unreleased");
  expect(await file(starter).json()).toEqual({ dependencies: { pocketbun: "^2.0.0" } });
  expect(prepare(temp.path, "2.0.0").exitCode).toBe(0);
  expect(prepare(temp.path, "2.0.0-rc.3").stderr.toString()).toContain("Refusing to downgrade");
  expect(await file("package.json").json()).toEqual({ version: "2.0.0" });
  expect(await file("CHANGELOG.md").text()).toBe(dated);
});

test("missing, empty or duplicate pending notes block release preparation", async () => {
  await using temp = await newTempDir("pocketbun-notes-");
  const pkg = join(temp.path, "package.json");
  await Bun.write(pkg, JSON.stringify({ version: "1.0.0" }));
  for (const notes of ["", "## Unreleased\n\n", "## Unreleased\n- One\n## Unreleased\n- Two\n"]) {
    await Bun.write(join(temp.path, "CHANGELOG.md"), notes + history);
    for (const version of ["1.0.1-rc.1", "1.0.1"]) {
      expect(prepare(temp.path, version).stderr.toString()).toContain("one non-empty CHANGELOG.md section");
    }
  }
  expect(await Bun.file(pkg).json()).toEqual({ version: "1.0.0" });
});
