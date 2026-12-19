// PocketBun-only: stage the requested release in a temporary checkout before publishing.

const versionPattern = /^([1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-rc\.[1-9]\d*)?$/;

export function parseReleaseVersion(version: string) {
  const match = versionPattern.exec(version);
  if (!match) {
    throw new Error(`Invalid PocketBun version '${version}'. Expected X.Y.Z or X.Y.Z-rc.N (N starts at 1).`);
  }
  return { major: match[1]!, candidate: Boolean(match[4]) };
}

function releaseChangelog(text: string, version: string, date: string): string {
  const { candidate } = parseReleaseVersion(version);
  const sections = text.split(/(?=^## )/m);
  const pending = sections.filter((section) => /^## Unreleased$/m.test(section));
  const dated = sections.filter((section) => section.startsWith(`## ${version} - `));
  // Retrying a failed stable publish must preserve its original date and notes.
  const retry = !candidate && dated.length > 0;
  const selected = retry ? dated : pending;
  const notes = selected[0]?.replace(/^[^\n]*/, "").trim();
  if (selected.length !== 1 || !notes) {
    throw new Error(`Expected one non-empty CHANGELOG.md section for ${retry ? version : "Unreleased"}.`);
  }
  if (candidate || retry) {
    return text;
  }
  return text.replace(/^## Unreleased$/m, `## ${version} - ${date}`);
}

if (import.meta.main) {
  const version = process.argv[2] ?? "";
  const { major, candidate } = parseReleaseVersion(version);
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

  // Leave the starter on the existing stable line until the new major ships.
  if (!candidate) {
    const path = "create-pocketbun/template/simple/package.json";
    const template = (await Bun.file(path).json()) as { dependencies: { pocketbun: string } };
    if (!template.dependencies.pocketbun.startsWith(`^${major}.`)) {
      template.dependencies.pocketbun = `^${version}`;
      await Bun.write(path, JSON.stringify(template, null, 2) + "\n");
    }
  }
}
