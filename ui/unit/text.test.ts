// Unit tests for the shared text helpers (ui/src/lib/text.ts): small pure formatters used across the interface.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bytes, capitalize, cleanTerminalCopy, errReason, errText, escapeHtml, escapeRegExp, lowerInPlace } from "../src/lib/text.ts";

test("errText / errReason read an error's message, dropping the API prefix", () => {
  assert.equal(errText(new Error("boom")), "boom");
  assert.equal(errText("plain"), "plain");
  assert.equal(errReason(new Error("GET /notes/x: 500 not found")), "not found");
  assert.equal(errReason("no prefix here"), "no prefix here");
});

test("errText gives a plugin's own reason, without the words of the call around it", () => {
  const said = "films.example.org cannot be reached";
  assert.equal(errText(new Error(`POST /api/plugins/demo/helper: 500 command failed: plugin demo: look_up: ${said}`)), said);
  assert.equal(errText(new Error(`command failed: plugin demo-two: ${said}`)), said);
  assert.equal(errText(new Error("POST /api/run: 500 command failed: typst: no such file")), "POST /api/run: 500 command failed: typst: no such file");
});

test("escapeRegExp escapes every regex metacharacter", () => {
  assert.equal(escapeRegExp("a.b*c+?^${}()|[]\\"), "a\\.b\\*c\\+\\?\\^\\$\\{\\}\\(\\)\\|\\[\\]\\\\");
  assert.equal(new RegExp(escapeRegExp("a.b")).test("axb"), false); // the dot is literal now
  assert.equal(new RegExp(escapeRegExp("a.b")).test("a.b"), true);
});

test("capitalize upper-cases only the first character, leaving the rest and the empty string", () => {
  assert.equal(capitalize("my report"), "My report");
  assert.equal(capitalize("ABC"), "ABC");
  assert.equal(capitalize(""), "");
});

test("escapeHtml escapes the four dangerous characters", () => {
  assert.equal(escapeHtml('<a href="x">&'), "&lt;a href=&quot;x&quot;&gt;&amp;");
});

test("lowerInPlace keeps indices stable when lowercasing changes a char's length", () => {
  assert.equal(lowerInPlace("ABC"), "abc");
  const s = "AİB"; // İ lowercases to two code units — kept as-is so a found index still marks the same text
  const out = lowerInPlace(s);
  assert.equal(out.length, s.length);
  assert.equal(out[0], "a");
});

test("bytes formats a size for a listing", () => {
  assert.equal(bytes(undefined), "");
  assert.equal(bytes(512), "512 B");
  assert.equal(bytes(3481), "3.4 KB");
  assert.equal(bytes(1_258_291), "1.2 MB");
  assert.equal(bytes(2_200_000_000), "2.05 GB");
});

test("cleanTerminalCopy trims row padding and collapses blank runs", () => {
  assert.equal(cleanTerminalCopy("  a   \r\n  \n\n\nb  "), "  a\n\nb");
  assert.equal(cleanTerminalCopy("\n\nx\n\n"), "x");
});
