// Unit tests for the CSV parser and writer (ui/src/lib/csv/parse.ts, write.ts): the pane reads a delimited file into a
// Sheet and writes it back, and a row the user never edited must come back byte-for-byte — else saving corrupts the
// file. Pure (no DOM, no I/O), so it runs under node's test runner with type stripping.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSheet, isNum, toNum } from "../src/lib/csv/parse.ts";
import { writeSheet } from "../src/lib/csv/write.ts";

const roundtrips = {
  "simple comma": "a,b,c\n1,2,3\n4,5,6\n",
  "no trailing newline": "a,b\n1,2",
  "a comma inside quotes": 'name,note\n"Smith, J",hi\n',
  "a newline inside quotes": 'a,b\n"line1\nline2",x\n',
  "an escaped quote": 'a,b\n"say ""hi""",y\n',
  "CRLF line endings": "a,b\r\n1,2\r\n",
  "semicolons": "a;b;c\n1;2;3\n",
  "tabs": "a\tb\n1\t2\n",
  "a space after each delimiter": "a, b, c\n1, 2, 3\n",
  "a byte-order mark": "﻿a,b\n1,2\n",
  "leading comment lines": "# a note\nname,x\nfoo,1\n",
  "every field quoted": '"a","b"\n"1","2"\n',
  "empty fields": "a,b,c\n1,,3\n",
};

test("an unedited sheet writes back byte-for-byte", () => {
  for (const [name, text] of Object.entries(roundtrips)) {
    const path = name === "tabs" ? "f.tsv" : "f.csv";
    const out = writeSheet(parseSheet(text, path));
    assert.equal(out, text, `roundtrip drifted for "${name}"`);
  }
});

test("an edited row is rewritten in the file's own layout", () => {
  const s = parseSheet('"a","b"\n"1","2"\n'); // quote-all
  s.rows[0][1] = "new, value"; // edit a cell
  s.raw[0] = null;             // mark the row edited (the pane does this)
  const out = writeSheet(s);
  assert.match(out, /"1","new, value"/); // kept quote-all, quoted the comma
});

test("isNum / toNum read numbers, Fortran exponents and inf/nan", () => {
  assert.equal(isNum("3.14"), true);
  assert.equal(isNum("-2"), true);
  assert.equal(isNum("1.5e3"), true);
  assert.equal(isNum("1.5D3"), true); // a Fortran exponent
  assert.equal(isNum("hello"), false);
  assert.equal(toNum("1.5D3"), 1500);
  assert.equal(toNum("-inf"), -Infinity);
  assert.equal(Number.isNaN(toNum("nan")), true);
  assert.equal(Number.isNaN(toNum("x")), true);
});

test("the header is found by shape, not assumed", () => {
  const withHeader = parseSheet("name,age\nalice,30\nbob,25\n");
  assert.equal(withHeader.headerSource, "row");
  assert.deepEqual(withHeader.header, ["name", "age"]);
  assert.equal(withHeader.rows.length, 2);
  // all-numeric first row: no header, synthesised column names
  const noHeader = parseSheet("1,2,3\n4,5,6\n");
  assert.equal(noHeader.headerSource, "none");
  assert.deepEqual(noHeader.header, ["col 1", "col 2", "col 3"]);
  assert.equal(noHeader.rows.length, 2);
});
