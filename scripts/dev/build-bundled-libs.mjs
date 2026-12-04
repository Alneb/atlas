// Build the plugin library bundles that are kept out of the repository (git-ignored) and produced at build time
// instead: mermaid's ui-lib — ~4 MB of library chunks esbuild splits out of the app's node_modules. Run this after the
// UI build, wherever the app or the plugins are packaged (CI, the Docker UI stage). It skips a plugin whose sources are
// not present (a build stage that copied only part of the tree), so it is safe to call anywhere.
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const builder = join(repo, "scripts/dev/plugin-ui.mjs");

// Plugins whose ui-lib is git-ignored and built here. Keep in step with .gitignore.
const bundled = ["plugins/beta/mermaid"];

for (const rel of bundled) {
  const dir = join(repo, rel);
  if (!existsSync(join(dir, "ui", "src"))) {
    console.log(`[bundled-libs] skip ${rel} (sources not present here)`);
    continue;
  }
  console.log(`[bundled-libs] building ${rel}`);
  execFileSync("node", [builder, dir], { stdio: "inherit" });
}
