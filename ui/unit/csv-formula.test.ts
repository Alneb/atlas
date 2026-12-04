// Unit tests for the spreadsheet formula engine (ui/src/lib/csv/formula.ts): the most intricate pure logic in the CSV
// pane — a reference grid, operator precedence, ranges and the common functions. Pure (no DOM, no I/O), so it runs
// under node's test runner with type stripping. Run: node --experimental-strip-types --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { colName, formulas, format, shiftRows } from "../src/lib/csv/formula.ts";

/** Evaluate a single formula in a one-cell grid. */
const ev = (expr: string): string => formulas([[`=${expr}`]]).shown(0, 0);

test("colName maps a column index to its letters", () => {
  assert.equal(colName(0), "A");
  assert.equal(colName(25), "Z");
  assert.equal(colName(26), "AA");
  assert.equal(colName(701), "ZZ");
});

test("arithmetic, precedence and associativity match a spreadsheet", () => {
  assert.equal(ev("1+2*3"), "7");
  assert.equal(ev("(1+2)*3"), "9");
  assert.equal(ev("2^3^2"), "512");   // ^ is right-associative
  assert.equal(ev("-2^2"), "4");      // unary minus binds tighter than ^ (Excel's rule)
  assert.equal(ev("50%"), "0.5");     // postfix percent
  assert.equal(ev("10/0"), "#DIV/0!");
});

test("references and ranges read the grid's own labels", () => {
  const f = formulas([["1", "2", "=A1+B1"], ["10", "20", "=SUM(A1:A2)"], ["3", "hi", "=A2*2"]]);
  assert.equal(f.shown(0, 2), "3");
  assert.equal(f.shown(1, 2), "11");
  assert.equal(f.shown(2, 2), "20");
  // SUM over a range skips the text cell, as a spreadsheet does
  assert.equal(formulas([["1"], ["x"], ["3"], ["=SUM(A1:A3)"]]).shown(3, 0), "4");
});

test("the common functions", () => {
  assert.equal(ev("ROUND(2.5,0)"), "3");
  assert.equal(ev("ROUND(25,-1)"), "30");
  assert.equal(ev("MOD(-3,5)"), "2");
  assert.equal(ev("MEDIAN(1,2,3,4)"), "2.5");
  assert.equal(ev("POWER(2,10)"), "1024");
  assert.equal(ev("SQRT(-1)"), "#VALUE!");
  assert.equal(ev("LEN(\"abc\")"), "3");
  assert.equal(ev("CONCAT(\"x\",1,TRUE)"), "x1TRUE");
  assert.equal(ev("IF(1>2,\"a\",\"b\")"), "b");
  assert.equal(ev("AVERAGE(1,2,3)"), "2");
});

test("errors read as a spreadsheet's", () => {
  assert.equal(ev("A1+"), "#ERROR!");       // a parse error
  assert.equal(ev("FOO()"), "#NAME?");      // an unknown function
  assert.equal(formulas([["=A1"]]).shown(0, 0), "#CYCLE!"); // a self-reference
  assert.equal(formulas([["=B1", "=A1"]]).shown(0, 0), "#CYCLE!"); // a two-cell cycle
});

test("comparisons: numbers numerically, otherwise text (case-insensitive)", () => {
  assert.equal(ev("2>10"), "FALSE");
  assert.equal(ev("\"a\"<\"b\""), "TRUE");
  assert.equal(ev("\"ABC\"=\"abc\""), "TRUE"); // case folded
  assert.equal(ev("1&2"), "12");               // & joins as text
});

test("format trims trailing zeros and caps significant digits", () => {
  assert.equal(format(3), "3");
  assert.equal(format(0.1 + 0.2), "0.3"); // not 0.30000000000000004
  assert.equal(format(1 / 3), "0.3333333333");
  assert.equal(format(Infinity), "#DIV/0!");
});

test("shiftRows moves every reference's row, leaving the rest as typed", () => {
  assert.equal(shiftRows("A1+B2", 1), "A2+B3");
  assert.equal(shiftRows("SUM(A1:A3)", 1), "SUM(A2:A4)");
  assert.equal(shiftRows("$A$1*2", 1), "$A$2*2"); // a grid-wide row shift moves absolute refs too
  assert.equal(shiftRows("UPPER(\"x\")", 1), "UPPER(\"x\")"); // no refs: unchanged
});
