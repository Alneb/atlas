// Unit tests for equation and figure numbering (ui/src/lib/equations.ts): how a note's $$…$$ displays and ![[…]]
// figures are numbered the LaTeX way, what a link to a label reads, and how a display is rewritten for KaTeX. The
// reading view, the editor and the link resolver all share these, so a drift renumbers a note's references.
import { test } from "node:test";
import assert from "node:assert/strict";
import { figureCaption, labelOf, noteEquations, numberedTex, refOf, rowSpans, texKey } from "../src/lib/equations.ts";

const MD = [
  "$$ E = mc^2 $$ ^e1",                                         // numbered, block id -> (1)
  "",
  "$$\\notag x = y $$",                                         // \notag: no number, no id
  "",
  "$$\\begin{align} a &= 1 \\\\ b &= 2 \\end{align}$$ ^rows",   // two rows -> (2),(3); id -> last
  "",
  "$$ y = 1 \\tag{\\star} $$",                                  // own \tag, not counted into byId
  "",
  "![[fig.png|A caption|600]] ^f1",                             // figure 1
  "",
  "```",
  "$$ z = 0 $$ ^code",                                          // inside a fence: skipped
  "```",
].join("\n");

test("noteEquations numbers displays in order, \\notag taking none", () => {
  const e = noteEquations(MD);
  assert.deepEqual([...e.byId], [["e1", "1"], ["rows", "3"]]); // e1=(1); align rows=(2),(3), id -> last
  assert.deepEqual([...e.figures], [["f1", "1"]]);
  assert.equal(e.byId.has("code"), false); // a display in a code fence is an example
});

test("refOf reads an equation as (n) and a figure as Figure n", () => {
  const e = noteEquations(MD);
  assert.equal(refOf(e, "e1"), "(1)");
  assert.equal(refOf(e, "rows"), "(3)");
  assert.equal(refOf(e, "f1"), "Figure 1");
  assert.equal(refOf(e, "missing"), undefined);
});

test("labelOf honours \\tag and \\notag, else takes the next number", () => {
  let n = 0;
  const next = () => ++n;
  assert.equal(labelOf("a = b", next), "1");
  assert.equal(labelOf("a = b \\tag{A.1}", next), "A.1"); // own tag, next not advanced
  assert.equal(labelOf("a = b \\notag", next), null);
  assert.equal(labelOf("c = d", next), "2"); // the two above did not consume a number
});

test("figureCaption keeps the caption, dropping size and placement", () => {
  assert.equal(figureCaption("![[fig.png|A caption|600|center]]"), "A caption");
  assert.equal(figureCaption("![[fig.png|600x400]]"), ""); // only a size: no caption
  assert.equal(figureCaption("![alt text](x.png)"), "alt text");
});

test("texKey strips $$, a block id and container prefixes to one comparable key", () => {
  assert.equal(texKey("> $$ a+b $$ ^x"), "a+b");
  assert.equal(texKey("$$\na + b\n$$"), "a + b");
});

test("rowSpans splits a multi-row environment, a trailing \\\\ making no row", () => {
  assert.equal(rowSpans("x = 1"), null); // not multi-row
  const rows = rowSpans("\\begin{align} a &= 1 \\\\ b &= 2 \\end{align}");
  assert.equal(rows?.length, 2);
  const trailing = rowSpans("\\begin{align} a &= 1 \\\\ \\end{align}");
  assert.equal(trailing?.length, 1); // the empty row after the last \\ is dropped
});

test("numberedTex adds \\tag per row and turns a numbered env into its drawable form", () => {
  const out = numberedTex("\\begin{align} a&=1 \\\\ b&=2 \\end{align}", ["2", "3"]);
  assert.match(out, /a&=1 \\tag\{2\}/);
  assert.match(out, /b&=2 \\tag\{3\}/);
});
