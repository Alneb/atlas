// Unit tests for PDF page geometry (ui/src/lib/pdf-geom.ts): mapping page space (PDF points, y up) to the shown page
// and back under every /Rotate, and cutting a page's characters into lines/runs, text and word spans — what places a
// highlight on the right words and redraws a mark across engines. Pure: no DOM.
import { test } from "node:test";
import assert from "node:assert/strict";
import { type Chars, findWords, lineBoxes, runsOf, textOf, toPage, toShown } from "../src/lib/pdf-geom.ts";

/** Build a Chars page from (char, x, y) cells; a `\n` code is a zero-box line break. */
function chars(cells: ([string, number, number] | "\n")[]): Chars {
  const codes: number[] = [], boxes: number[] = [], gen: number[] = [];
  for (const cell of cells) {
    if (cell === "\n") { codes.push(10); boxes.push(0, 0, 0, 0); gen.push(0); continue; }
    const [ch, x, y] = cell;
    codes.push(ch.codePointAt(0)!); boxes.push(x, y, x + 10, y + 12); gen.push(0);
  }
  return { codes: Uint32Array.from(codes), boxes: Float32Array.from(boxes), generated: Uint8Array.from(gen) };
}

test("toShown and toPage are exact inverses under every rotation", () => {
  const view: [number, number, number, number] = [10, 20, 210, 320];
  for (const rot of [0, 1, 2, 3]) {
    const [X, Y] = toShown(view, rot, 55, 66);
    const [x, y] = toPage(view, rot, X, Y);
    assert.ok(Math.abs(x - 55) < 1e-9 && Math.abs(y - 66) < 1e-9, `rotation ${rot} is not invertible`);
  }
});

test("toShown flips y and handles quarter turns", () => {
  const view: [number, number, number, number] = [0, 0, 100, 200];
  assert.deepEqual(toShown(view, 0, 10, 180), [10, 20]);  // y down: 200-180
  assert.deepEqual(toShown(view, 1, 10, 180), [180, 10]); // a quarter turn swaps axes
});

const PAGE = chars([["H", 0, 100], ["i", 10, 100], "\n", ["w", 0, 80], ["o", 10, 80], ["r", 20, 80], ["l", 30, 80], ["d", 40, 80]]);

test("runsOf cuts characters into one run per line, each ending a line", () => {
  const runs = runsOf(PAGE);
  assert.deepEqual(runs.map((r) => r.text), ["Hi", "world"]);
  assert.equal(runs.every((r) => r.eol), true);
  assert.deepEqual(runs[1].box, [0, 80, 50, 92]); // the run's bounding box in page space
});

test("textOf turns a line break into a space and squashes runs", () => {
  assert.equal(textOf(PAGE, 0, PAGE.codes.length), "Hi world");
});

test("findWords locates a word, and one split across a line break", () => {
  assert.deepEqual(findWords(PAGE, "world"), [3, 8]); // index 2 is the break
  assert.deepEqual(findWords(PAGE, "hi world"), [0, 8]); // the break is skipped when matching
  assert.equal(findWords(PAGE, "absent"), null);
});

test("lineBoxes gives one box per line-run of a character span (a highlight's quads)", () => {
  const runs = runsOf(PAGE);
  assert.deepEqual(lineBoxes(PAGE, runs, 3, 8), [[0, 80, 50, 92]]); // the whole word on one line
});
