#!/usr/bin/env bun
// PocketBun-only: keep the docs header in sync with both release versions.

const outputPath = "docs/_data/pocketbun.yml";
const { version } = (await Bun.file("package.json").json()) as { version?: unknown };
if (typeof version !== "string") {
  throw new Error("Missing or invalid package.json version.");
}
const pocketbaseTag = (await Bun.file("pocketbase_tag.txt").text()).trim();
const content = `# Generated from package.json and pocketbase_tag.txt by bun run docs:version.
version: ${JSON.stringify(version)}
pocketbase_tag: ${JSON.stringify(pocketbaseTag)}
`;

if (!process.argv.includes("--check")) {
  await Bun.write(outputPath, content);
} else if ((await Bun.file(outputPath).text()) !== content) {
  throw new Error(`${outputPath} is stale. Run: bun run docs:version`);
}
