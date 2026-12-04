// Unit tests for in-note anchors (ui/src/lib/note-anchor.ts): how a link's `#…` finds a heading or a `^block`, and
// what an embed pulls in. Links, bookmarks and note embeds all depend on this, so a drift misdirects every one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { anchorLine, HEADING, linkParts, noteHeadings, sectionOf } from "../src/lib/note-anchor.ts";

const MD = [
  "# Top",
  "",
  "intro para",
  "",
  "## Sub A",
  "line one",
  "line two",
  "",
  "## Sub B",
  "- item one ^blk1",
  "- item two",
  "",
  "a paragraph here",
  "that wraps ^blk2",
  "",
  "| a | b |",
  "| 1 | 2 |",
  "^tbl",
].join("\n");

test("HEADING keeps a trailing # in the text but drops a closing run", () => {
  assert.equal(HEADING.exec("# C#")?.[2], "C#");           // a lone trailing # is part of the name
  assert.equal(HEADING.exec("## Title ##")?.[2], "Title"); // a ` ##` close is not
  assert.equal(HEADING.exec("not a heading"), null);
});

test("linkParts splits a wikilink into target and anchor, dropping brackets and alias", () => {
  assert.deepEqual(linkParts("[[N#^blk1|label]]"), ["N", "^blk1"]);
  assert.deepEqual(linkParts("[[Note#Heading]]"), ["Note", "Heading"]);
  assert.deepEqual(linkParts("[[N]]"), ["N", undefined]);
});

test("noteHeadings lists headings outside code and frontmatter", () => {
  const hs = noteHeadings(MD.split("\n"));
  assert.deepEqual(hs.map((h) => `${h.level}:${h.text}`), ["1:Top", "2:Sub A", "2:Sub B"]);
  // frontmatter `#` lines are YAML comments, not headings; a fenced `#` is code
  const withFm = ["---", "# not a heading (yaml)", "---", "```", "# nor this", "```", "# Real"].join("\n");
  assert.deepEqual(noteHeadings(withFm.split("\n")).map((h) => h.text), ["Real"]);
});

test("anchorLine finds a heading (1-based) or a ^block line", () => {
  assert.equal(anchorLine(MD, "Sub B"), 9);
  assert.equal(anchorLine(MD, "sub a"), 5);   // case-insensitive
  assert.equal(anchorLine(MD, "^blk1"), 10);
  assert.equal(anchorLine(MD, "nope"), undefined);
});

test("sectionOf returns a heading's section down to the next heading of its level or above", () => {
  assert.equal(sectionOf(MD, "Sub A"), "## Sub A\nline one\nline two\n");
});

test("sectionOf pulls the right block for a ^id", () => {
  assert.equal(sectionOf(MD, "^blk1"), "- item one");                 // the list item, id stripped
  assert.equal(sectionOf(MD, "^blk2"), "a paragraph here\nthat wraps"); // the whole wrapped paragraph
  assert.equal(sectionOf(MD, "^tbl"), "| a | b |\n| 1 | 2 |");        // the block above an id-alone line
});
