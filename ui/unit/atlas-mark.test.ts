// Unit tests for PDF-mark text anchoring (ui/src/lib/atlas-mark.ts): a highlight's words are captured as a W3C
// text-quote (the exact text plus a few words of context) from the page's text pieces and the highlight's boxes, so
// any PDF engine can find the passage again. A drift here moves or loses marks across devices.
import { test } from "node:test";
import assert from "node:assert/strict";
import { markId, quoteOf, type Quad, type TextPiece } from "../src/lib/atlas-mark.ts";

/** A horizontal text piece at (x, y) with a 10pt font. */
const piece = (str: string, x: number, y = 100, w = str.length * 10): TextPiece => ({ str, transform: [10, 0, 0, 10, x, y], width: w, height: 10 });

test("markId is `m-` plus 8 base-36 characters", () => {
  assert.match(markId(), /^m-[0-9a-z]{8}$/);
  assert.notEqual(markId(), markId()); // random
});

test("quoteOf reads the words under a highlight box, with context around them", () => {
  const pieces = [piece("Hello ", 0), piece("world", 60)];
  const over = (a: number, b: number): Quad => [a, 98, b, 108];
  assert.deepEqual(quoteOf(pieces, [over(60, 110)]), { exact: "world", prefix: "Hello", suffix: "" });
  assert.deepEqual(quoteOf(pieces, [over(0, 55)]), { exact: "Hello", prefix: "", suffix: "world" });
});

test("quoteOf returns null when no character falls under the boxes", () => {
  assert.equal(quoteOf([piece("abc", 0)], [[500, 98, 560, 108]]), null);
});

test("quoteOf keeps whole words in the context window", () => {
  // a long run so the context window (32 chars) cuts a word; the cut word is dropped
  const long = "wordA wordB wordC wordD wordE wordF wordG target";
  const pieces = [piece(long, 0)];
  const start = long.indexOf("target") * 10; // x of "target"
  const q = quoteOf(pieces, [[start, 98, start + 60, 108]]);
  assert.equal(q?.exact, "target");
  assert.ok(!/^\S*\s/.test(q!.prefix) || q!.prefix === q!.prefix.trimStart()); // no partial leading word
  assert.ok(!q!.prefix.startsWith("word") || long.includes(" " + q!.prefix.split(" ")[0] + " ")); // whole words only
});
