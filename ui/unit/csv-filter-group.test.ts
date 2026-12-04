// Unit tests for the CSV column filters, column statistics and grouping (ui/src/lib/csv/filter.ts, group.ts). Pure,
// but they import "./parse" without a file extension, so this suite relies on the resolve hook (unit/resolve-ts.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { compare, compile, stats } from "../src/lib/csv/filter.ts";
import { groupFilter, groupRows, measure } from "../src/lib/csv/group.ts";

/** Run a compiled filter over cells, returning the ones it keeps. */
const keep = (src: string, cells: string[]): string[] => { const f = compile(src); return f ? cells.filter(f) : cells; };

test("compile reads the column-filter mini-language", () => {
  assert.deepEqual(keep(">0.5", ["0.7", "0.2", "1", "x"]), ["0.7", "1"]);
  assert.deepEqual(keep("<=3", ["1", "3", "4"]), ["1", "3"]);
  assert.deepEqual(keep("1..5", ["0", "3", "5", "9"]), ["3", "5"]);
  assert.deepEqual(keep("=Mott", ["Mott", "mott", "Bohr"]), ["Mott", "mott"]); // text, case-insensitive
  assert.deepEqual(keep("!=0", ["0", "1", "text"]), ["1", "text"]); // text is != a number
  assert.deepEqual(keep("empty", ["", " ", "x"]), ["", " "]);
  assert.deepEqual(keep("!empty", ["", "x"]), ["x"]);
  assert.deepEqual(keep("/^U\\d/i", ["U5", "u7", "X1"]), ["U5", "u7"]); // a regex
  assert.deepEqual(keep("mott", ["Mott H", "Bohr"]), ["Mott H"]); // bare text: contains
  assert.deepEqual(keep("!mott", ["Mott H", "Bohr"]), ["Bohr"]); // !text: does not contain
  assert.equal(compile("  "), null); // an empty filter keeps everything
});

test("a half-typed regex falls back to a text match rather than throwing", () => {
  assert.deepEqual(keep("/[unclosed", ["a/[unclosed/b", "x"]), ["a/[unclosed/b"]);
});

test("stats summarise a column: counts, numeric aggregates, the top value", () => {
  const s = stats(["1", "2", "3", "", "x", "2"]);
  assert.equal(s.count, 6);
  assert.equal(s.filled, 5);
  assert.equal(s.num?.n, 4);
  assert.equal(s.num?.sum, 8);
  assert.equal(s.num?.mean, 2);
  assert.equal(s.num?.min, 1);
  assert.equal(s.num?.max, 3);
  assert.deepEqual(s.top, { value: "2", n: 2 });
});

test("compare: numbers by value (blanks/text after), text naturally", () => {
  assert.equal(compare("2", "10", true) < 0, true);   // numeric, not lexicographic
  assert.equal(compare("item2", "item10", false) < 0, true); // natural order
  assert.equal(compare("5", "", true) < 0, true);      // a number before a blank
  assert.equal(compare("5", "x", true) < 0, true);     // a number before text
});

test("groupRows groups by a column and totals the numeric ones, blanks last", () => {
  const rows = [["a", "10"], ["b", "20"], ["a", "5"], ["", "1"]];
  const { groups, all } = groupRows(rows, [0, 1, 2, 3], 0, [1], false, 1);
  assert.deepEqual(groups.map((g) => g.key), ["a", "b", ""]); // blank group last
  assert.deepEqual(groups[0].rows, [0, 2]);
  assert.equal(measure(groups[0].totals.get(1), "sum"), 15);
  assert.equal(measure(groups[1].totals.get(1), "sum"), 20);
  assert.equal(measure(all.get(1), "sum"), 36);
});

test("a numeric group folds equal values and groupFilter keeps exactly its rows", () => {
  const rows = [["10", "x"], ["10.0", "y"], ["20", "z"]];
  const { groups } = groupRows(rows, [0, 1, 2], 0, [], true, 1);
  assert.equal(groups.length, 2); // "10" and "10.0" fold into one numeric group
  const first = groups[0];
  assert.deepEqual(first.rows, [0, 1]);
  // its filter selects the same rows back out of the column
  const f = compile(groupFilter(first.key))!;
  assert.deepEqual(["10", "10.0", "20"].filter(f), ["10", "10.0"]);
});
