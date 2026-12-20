// Ported from pocketbase/ui/embed.go

import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// DistDirFS contains the admin UI dist directory files (without the "dist" prefix).
// Resolve both source and bundled layouts independently of the application's CWD,
// using static URLs so `bun compile` does not emit TS100175 for `node_modules/pocketbun/dist`.
const candidates = [
  fileURLToPath(new URL("../../vendor/pocketbase-admin-ui/dist", import.meta.url)),
  fileURLToPath(new URL("../vendor/pocketbase-admin-ui/dist", import.meta.url)),
];
export const DistDirFS = {
  root: candidates.find(existsSync) ?? candidates[0]!,
};
