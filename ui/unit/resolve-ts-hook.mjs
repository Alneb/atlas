// A node ESM resolve hook: a relative import with no extension that does not resolve on its own is retried with the
// extensions the app's source uses, in the order Vite would — `.ts`, then `.svelte.ts`, then `/index.ts`. Anything
// that already resolves (a bare package, a `.ts` written in full, a `.json`) is left to the default resolver. This is
// a test-only convenience so pure modules can be imported straight from source; it never runs in the app or a build.
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CANDIDATES = [".ts", ".svelte.ts", "/index.ts"];

export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (e) {
    // only a relative or absolute file specifier with no extension of its own is worth retrying
    if ((e?.code !== "ERR_MODULE_NOT_FOUND" && e?.code !== "ERR_UNSUPPORTED_DIR_IMPORT") || !/^[./]/.test(specifier)) throw e;
    const base = context.parentURL ? new URL(specifier, context.parentURL) : new URL(specifier);
    for (const ext of CANDIDATES) {
      const url = new URL(base.href + ext);
      if (existsSync(fileURLToPath(url))) return { url: url.href, shortCircuit: true };
    }
    throw e;
  }
}
