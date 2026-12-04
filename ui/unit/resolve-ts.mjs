// Bootstrap for the ui/unit tests: registers the resolve hook that lets the app's extensionless TypeScript imports
// (`import { toNum } from "./parse"`, as Vite resolves them) load under node. Used by package.json's `unit` script
// with `--import ./unit/resolve-ts.mjs`. The hook runs in its own module thread, so it lives in a sibling file.
import { register } from "node:module";
register("./resolve-ts-hook.mjs", import.meta.url);
