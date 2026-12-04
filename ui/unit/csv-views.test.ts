// Unit tests for a table's saved views (ui/src/lib/csv/views.ts): they live in a ```table-views``` block in the CSV's
// companion note, so writing them must leave the owner's surrounding text untouched and roundtrip cleanly.
import { test } from "node:test";
import assert from "node:assert/strict";
import { describeView, readViews, writeViews, type TableView } from "../src/lib/csv/views.ts";

const VIEWS: TableView[] = [
  { name: "cheap", filters: { price: "<5" }, sort: { col: "price", dir: 1 }, hidden: ["notes"] },
  { name: "all" },
];

test("writeViews adds the block, readViews reads it back unchanged", () => {
  const note = "# My table\n\nsome prose\n";
  const out = writeViews(note, VIEWS);
  assert.match(out, /```table-views\n/);
  assert.match(out, /^# My table\n\nsome prose\n\n```table-views/); // prose kept, blank line before the block
  assert.deepEqual(readViews(out), VIEWS);
});

test("writeViews replaces an existing block without disturbing the text around it", () => {
  const note = "intro\n\n```table-views\n{\"name\":\"old\"}\n```\n\nmore\n";
  const out = writeViews(note, [{ name: "new" }]);
  assert.match(out, /intro\n\n```table-views\n\{"name":"new"\}\n```\n\nmore\n/);
  assert.deepEqual(readViews(out).map((v) => v.name), ["new"]);
});

test("writeViews with no views removes the block and tidies the gap", () => {
  const withBlock = writeViews("# T\n\nprose\n", VIEWS);
  assert.equal(writeViews(withBlock, []), "# T\n\nprose\n");
});

test("readViews skips a blank or hand-written line and clears empty parts", () => {
  const md = "```table-views\n\n{\"name\":\"a\",\"quick\":\"\",\"filters\":{\"x\":\"  \"}}\nnot json\n```";
  assert.deepEqual(readViews(md), [{ name: "a" }]); // empty quick and blank filter dropped
});

test("describeView reads a view in words", () => {
  assert.equal(describeView(VIEWS[0]), "price <5 · sorted by price ▲ · notes hidden");
  assert.equal(describeView({ name: "x" }), "every row, the file's order");
  assert.equal(describeView({ name: "x", group: "kind" }), "grouped by kind");
});
