// PocketBun-only: stage the requested release in a temporary checkout before publishing.

export function validateReleaseVersion(version: string): void {
  if (!/^[1-9]\d*\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) {
    throw new Error(`Invalid PocketBun version '${version}'. Expected X.Y.Z.`);
  }
}

function releaseChangelog(text: string, version: string, date: string): string {
  const sections = text.split(/(?=^## )/m);
  const dated = sections.filter((section) => section.startsWith(`## ${version} - `));
  // A retry after a failed publish must preserve the original date and notes.
  const selected = dated.length ? dated : sections.filter((section) => /^## Unreleased$/m.test(section));
  const notes = selected[0]?.replace(/^[^\n]*/, "").trim();
  if (selected.length !== 1 || !notes) {
    throw new Error(`Expected one non-empty CHANGELOG.md section for ${dated.length ? version : "Unreleased"}.`);
  }
  if (dated.length) {
    return text;
  }
  return text.replace(/^## Unreleased$/m, `## ${version} - ${date}`);
}

if (import.meta.main) {
  const version = process.argv[2] ?? "";
  validateReleaseVersion(version);
  const pkg = (await Bun.file("package.json").json()) as { version: string };
  if (Bun.semver.order(version, pkg.version) < 0) {
    throw new Error(`Refusing to downgrade PocketBun from ${pkg.version} to ${version}.`);
  }

  const notes = await Bun.file("CHANGELOG.md").text();
  const changelog = releaseChangelog(notes, version, new Date().toISOString().slice(0, 10));
  pkg.version = version;
  await Bun.write("package.json", JSON.stringify(pkg, null, 2) + "\n");
  if (changelog !== notes) {
    await Bun.write("CHANGELOG.md", changelog);
  }

  // Keep the starter's minimum version unchanged within a major.
  const path = "create-pocketbun/template/simple/package.json";
  const template = (await Bun.file(path).json()) as { dependencies: { pocketbun: string } };
  const [major] = version.split(".");
  if (!template.dependencies.pocketbun.startsWith(`^${major}.`)) {
    template.dependencies.pocketbun = `^${version}`;
    await Bun.write(path, JSON.stringify(template, null, 2) + "\n");
  }
}
