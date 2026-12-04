// Unit tests for two rules the editor and the reading view share with the core: what a #tag is (ui/src/lib/tag-syntax.ts,
// mirroring tags.rs) and whether a display formula is closed (ui/src/lib/math-close.ts). If either drifts from the
// core, the same text draws two ways (a tag the pane counts but the editor doesn't, a formula that renders here but
// not there).
import { test } from "node:test";
import assert from "node:assert/strict";
import { tagAt, tagMayFollow } from "../src/lib/tag-syntax.ts";
import { displayClosed } from "../src/lib/math-close.ts";

test("tagAt reads a tag body, rejecting a pure number and a doubled slash", () => {
  assert.equal(tagAt("project done"), "project");
  assert.equal(tagAt("a/b/c and more"), "a/b/c"); // nested tags
  assert.equal(tagAt("1a "), "1a");               // a digit is fine with a letter
  assert.equal(tagAt("1984"), null);              // all digits: a number, not a tag
  assert.equal(tagAt("//x"), null);               // a doubled slash
  assert.equal(tagAt(" leading space"), null);    // nothing right after the #
});

test("tagMayFollow allows a # at a boundary but not mid-word or starting a link", () => {
  assert.equal(tagMayFollow(undefined), true); // the line's start
  assert.equal(tagMayFollow(" "), true);
  assert.equal(tagMayFollow("("), true);
  assert.equal(tagMayFollow("a"), false);          // a#b in prose is not a tag
  assert.equal(tagMayFollow("[", "["), false);     // [[#Heading]] — a link target, not a tag
  assert.equal(tagMayFollow("(", "]"), false);     // [x](#anchor) — a link, not a tag
  assert.equal(tagMayFollow("[", " "), true);      // a lone [#tag] may start one
});

/** Run displayClosed over a whole string, the opener assumed at position 0. */
const closed = (s: string, closer = "$$"): boolean => displayClosed((a, b) => s.slice(a, b), s.length, 0, closer);

test("displayClosed finds a closer before the next heading or the end", () => {
  assert.equal(closed(" x = 1 $$ and prose"), true);
  assert.equal(closed(" a\n b\n$$"), true);          // multi-line, blank-safe
  assert.equal(closed(" x no end at all"), false);    // unclosed: plain text
  assert.equal(closed(" x \n# Heading\n$$"), false);  // a heading before the closer bounds it
  assert.equal(closed(" x \\] more", "\\]"), true);  // the \[ \] closer
});

test("displayClosed spans chunk boundaries (a closer far past the opener)", () => {
  const long = " " + "a ".repeat(9000) + "$$"; // > one 8192-byte chunk before the closer
  assert.equal(closed(long), true);
});
