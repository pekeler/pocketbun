// PocketBun-only: check the independent package version, upstream target and Bun requirement.

import { parseReleaseVersion } from "./release_version.ts";

type PackageJson = {
  version?: unknown;
  engines?: { bun?: unknown };
  devDependencies?: { "@types/bun"?: unknown };
};

function fail(message: string): never {
  throw new Error(message);
}

const releaseVersion = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/;
const pocketbaseTag = (await Bun.file("pocketbase_tag.txt").text()).trim();
if (!pocketbaseTag.startsWith("v") || !releaseVersion.test(pocketbaseTag.slice(1))) {
  fail(`Invalid pocketbase_tag.txt value '${pocketbaseTag}'. Expected vX.Y.Z.`);
}

const packageJson = (await Bun.file("package.json").json()) as PackageJson;
if (typeof packageJson.version !== "string") {
  fail("Missing or invalid package.json version.");
}

const packageVersion = packageJson.version;
const { candidate } = parseReleaseVersion(packageVersion);

const template = (await Bun.file("create-pocketbun/template/simple/package.json").json()) as {
  dependencies?: { pocketbun?: unknown };
};
const range = template.dependencies?.pocketbun;
// Before the first stable release the existing generator installs npm's latest tag.
const initialCandidate = packageVersion.startsWith("1.0.0-rc.") && range === "latest";
if (
  !initialCandidate &&
  (typeof range !== "string" ||
    !range.startsWith("^") ||
    !releaseVersion.test(range.slice(1)) ||
    (!candidate && !Bun.semver.satisfies(packageVersion, range)))
) {
  fail("Expected the starter to use a stable caret range compatible with the released PocketBun major.");
}

const bunEngine = packageJson.engines?.bun;
const bunEngineMatch = typeof bunEngine === "string" ? bunEngine.match(/^>=([0-9]+\.[0-9]+\.[0-9]+)$/) : null;
if (!bunEngineMatch) {
  fail(`Missing or invalid package.json engines.bun '${String(bunEngine)}'. Expected >=X.Y.Z.`);
}

const bunMinimum = bunEngineMatch[1];
const expectedBunEngine = `>=${bunMinimum}`;
if (packageJson.devDependencies?.["@types/bun"] !== `^${bunMinimum}`) {
  fail(`Expected package.json @types/bun to be ^${bunMinimum}.`);
}

for (const path of [
  "create-pocketbun/package.json",
  "create-pocketbun/template/simple/package.json",
  "examples/simple/package.json",
  "examples/advanced/package.json",
]) {
  const value = (await Bun.file(path).json()) as PackageJson;
  if (value.engines?.bun !== expectedBunEngine) {
    fail(`Expected ${path} engines.bun to be ${expectedBunEngine}.`);
  }
}

for (const path of [".github/workflows/ci.yml", ".github/workflows/cluster-runtime-qualification.yml"]) {
  const workflow = await Bun.file(path).text();
  const versions = [...workflow.matchAll(/bun-version:\s*([^\s]+)/g)].map((match) => match[1]);
  if (!versions.length || versions.some((version) => version !== bunMinimum)) {
    fail(`Expected every ${path} Bun pin to be ${bunMinimum}.`);
  }
}

const readme = await Bun.file("README.md").text();
if (!readme.includes(`Compatible with PocketBase \`${pocketbaseTag}\``)) {
  fail(`Expected README.md to show compatibility with PocketBase ${pocketbaseTag}.`);
}
if (!readme.includes(`PocketBun requires Bun \`v${bunMinimum}\` or newer.`)) {
  fail(`Expected README.md to require Bun v${bunMinimum}.`);
}

console.log(`Version sources are aligned: PocketBase ${pocketbaseTag}, PocketBun ${packageVersion}, Bun ${bunMinimum}`);
