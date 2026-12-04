// Unit tests for section properties (ui/src/lib/section-props.ts): `key:: value` lines scoped to a heading's section
// and inherited by the sections inside it, plus the note's frontmatter and that section's tasks. Powers expressions
// and blocks, so a drift changes what every expression in a note sees.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fieldValue, lineOf, scopeAt } from "../src/lib/section-props.ts";

const NOTE = [
  "---",
  "title: T",
  "status: open",
  "---",
  "",
  "intro",
  "",
  "## Results",
  "run:: A",
  "Sample size:: 4",
  "",
  "- [ ] do it 📅 2024-01-02",
  "- [x] done",
  "",
  "### Sub",
  "note:: inner",
  "",
  "text here",
].join("\n");

test("fieldValue coerces numbers and booleans, leaves the rest text", () => {
  assert.equal(fieldValue("3"), 3);
  assert.equal(fieldValue("  -2.5 "), -2.5);
  assert.equal(fieldValue("true"), true);
  assert.equal(fieldValue("false"), false);
  assert.equal(fieldValue("2024-01-01"), "2024-01-01"); // a date stays text
  assert.equal(fieldValue("[[Link]]"), "[[Link]]");
  assert.equal(fieldValue("hello"), "hello");
});

test("a line sees its section's properties, inherited and merged with frontmatter", () => {
  const deep = scopeAt(NOTE, 18); // "text here", under ### Sub
  assert.equal(deep.heading, "Sub");
  assert.deepEqual(deep.props, { title: "T", status: "open", run: "A", "Sample size": 4, sample_size: 4, note: "inner" });
  assert.equal(deep.note.title, "T"); // frontmatter kept apart too
});

test("a property's name is also offered as a plain snake_case alias", () => {
  const at = scopeAt(NOTE, 9);
  assert.equal(at.section["Sample size"], 4);
  assert.equal(at.section.sample_size, 4);
});

test("a section does not see a property set only in a deeper one", () => {
  const results = scopeAt(NOTE, 9); // under ## Results, above ### Sub
  assert.equal(results.heading, "Results");
  assert.equal("note" in results.section, false);
});

test("tasks of a section carry their done state and due date", () => {
  const at = scopeAt(NOTE, 9);
  assert.deepEqual(at.tasks, [
    { text: "do it", done: false, line: 12, due: "2024-01-02" },
    { text: "done", done: true, line: 13, due: undefined }, // the `due` key is always present, undefined when none
  ]);
});

test("a `key:: value` inside a code fence is not a property", () => {
  const note = ["## H", "```", "std:: not a prop", "```", "real:: yes"].join("\n");
  const at = scopeAt(note, 5);
  assert.equal(at.section.real, "yes");
  assert.equal("std" in at.section, false);
});

test("lineOf finds the 1-based line of a needle", () => {
  assert.equal(lineOf(NOTE, "## Results"), 8);
  assert.equal(lineOf(NOTE, "not present"), 1);
});
