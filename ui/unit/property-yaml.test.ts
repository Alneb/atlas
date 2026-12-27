import assert from "node:assert/strict";
import { test } from "node:test";
import { parseYaml } from "../src/lib/property-model.ts";

test("LaTeX in a quoted property does not hide the others", () => {
  const p = parseYaml('type: Study\nquestion: "a $\\mu$ scan, $\\tau$, \\"so\\""\nup: "[[P]]"');
  assert.deepEqual(p, { type: "Study", question: 'a $\\mu$ scan, $\\tau$, "so"', up: "[[P]]" });
});

test("what reads as it is keeps YAML's own escapes; what is broken otherwise stays unread", () => {
  assert.deepEqual(parseYaml('a: "x\\ty"'), { a: "x\ty" });
  assert.equal(parseYaml("a: b: c: ["), null);
});
