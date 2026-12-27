import { test } from "node:test";
import assert from "node:assert/strict";
import { commandFits } from "../src/lib/command-fit";
import type { PaneSpec } from "../src/lib/panes";

const at = (spec?: PaneSpec, playing = false) => ({ spec, playing });

test("the palette offers a command only where it can act", () => {
  const note = at({ kind: "editor", path: "a/b.md" }), code = at({ kind: "editor", path: "a/b.rs" }), pdf = at({ kind: "pdf", path: "p.pdf" });
  assert.equal(commandFits("note.bold", note), true);
  assert.equal(commandFits("note.bold", code), false);
  assert.equal(commandFits("note.bold", at()), false);
  assert.equal(commandFits("pdf.export-marks", pdf), true);
  assert.equal(commandFits("pdf.export-marks", note), false);
  assert.equal(commandFits("pdf.migrate-marks", note), true, "about the whole vault");
  assert.equal(commandFits("player.time", note), false);
  assert.equal(commandFits("player.time", at(undefined, true)), true);
  assert.equal(commandFits("ui.search", at()), true);
});
