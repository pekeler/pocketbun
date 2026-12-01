// Ported from pocketbase/ui/embed.go

import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// DistDirFS contains the admin UI dist directory files (without the "dist" prefix).
// Resolve both source and bundled layouts independently of the application's CWD.
const moduleDir = dirname(fileURLToPath(import.meta.url));
const candidates = ["../../vendor/pocketbase-admin-ui/dist", "../vendor/pocketbase-admin-ui/dist"];
export const DistDirFS = {
  root: candidates.map((path) => resolve(moduleDir, path)).find(existsSync) ?? resolve(moduleDir, candidates[0]!),
};
