// PocketBun-only: verifies that serve and embed resolve real Admin UI and branding assets.

import { describe, expect, it } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { DistDirFS } from "../ui/embed.ts";
import { adminBrandingScriptPath } from "./serve.ts";

describe("serve asset paths", () => {
  it("resolves the vendored Admin UI dist directory", () => {
    expect(existsSync(join(DistDirFS.root, "index.html"))).toBeTrue();
  });

  it("resolves the Admin UI branding script", () => {
    expect(adminBrandingScriptPath.endsWith("admin_branding.js")).toBeTrue();
    expect(existsSync(adminBrandingScriptPath)).toBeTrue();
  });
});
