#!/usr/bin/env node
// Import loops among the interface's modules (static value imports; `import type` and dynamic `import()` do not count).
// A loop makes its files one file: none can be read, changed or loaded alone. Prints each and fails on any not listed.
//   node scripts/dev/check-loops.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize, relative } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "../../ui/src");
/** Loops that are the shape of the thing: a form holds a list of records, each record a form. */
const ALLOWED = [["components/FormFields.svelte", "components/RecordCards.svelte"]];

const files = readdirSync(SRC, { recursive: true }).map((f) => join(SRC, f))
  .filter((f) => /\.(ts|js|svelte)$/.test(f) && !f.endsWith(".d.ts") && !f.includes("/vendor/") && statSync(f).isFile());
const known = new Set(files);
const resolve = (from, spec) => {
  if (!spec.startsWith(".")) return null;
  const p = normalize(join(dirname(from), spec.split("?")[0]));
  return [p, `${p}.ts`, `${p}.svelte.ts`, `${p}.js`, p.replace(/\.js$/, ".ts"), join(p, "index.ts")].find((x) => known.has(x)) ?? null;
};
const IMPORT = /(?:^|\n)[ \t]*(?:import|export)\s+(?!type\b)([^;'"]*?)\s*(?:from\s*)?["']([^"']+)["']/g;
const onlyTypes = (names) => { const m = /^\{([^}]*)\}$/.exec(names.trim()); return !!m && m[1].split(",").map((x) => x.trim()).filter(Boolean).every((x) => x.startsWith("type ")); };
const graph = new Map(files.map((f) => [f, new Set([...readFileSync(f, "utf8").matchAll(IMPORT)]
  .filter((m) => !onlyTypes(m[1])).map((m) => resolve(f, m[2])).filter((x) => x && x !== f))]));

// Tarjan's strongly connected components
const index = new Map(), low = new Map(), stack = [], on = new Set(), loops = [];
function visit(v) {
  index.set(v, index.size); low.set(v, index.get(v)); stack.push(v); on.add(v);
  for (const w of graph.get(v)) {
    if (!index.has(w)) { visit(w); low.set(v, Math.min(low.get(v), low.get(w))); }
    else if (on.has(w)) low.set(v, Math.min(low.get(v), index.get(w)));
  }
  if (low.get(v) !== index.get(v)) return;
  const loop = [];
  for (let w; w !== v;) { w = stack.pop(); on.delete(w); loop.push(relative(SRC, w)); }
  if (loop.length > 1) loops.push(loop.sort());
}
for (const f of files) if (!index.has(f)) visit(f);

const bad = loops.filter((l) => !ALLOWED.some((a) => a.join() === l.join()));
for (const l of bad) console.log(`import loop of ${l.length} files:\n  ${l.join("\n  ")}`);
console.log(`[loops] ${files.length} files, findings: ${bad.length}`);
process.exit(bad.length ? 1 : 0);
