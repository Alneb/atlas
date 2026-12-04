// Unit tests for the Bases filter DSL (ui/src/lib/base-filter.ts): the condition editor reads a filter expression
// Obsidian wrote and writes it back, so a roundtrip that drifts would silently rewrite a user's `.base` file. Pure
// (no DOM), so it runs under node's test runner with type stripping. Run: node --experimental-strip-types --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { OPS, arity, read, write, type Condition, type FieldType, type OpId } from "../src/lib/base-filter.ts";

/** A sample condition for an operator on a type: the right number of values, a number where the type wants one. */
function sample(type: FieldType, op: OpId): Condition {
  const prop = type === "bool" ? "done" : type === "folder" ? "Projects" : type === "tags" ? "file.tags" : type === "links" ? "file.links" : "status";
  const ar = arity(op);
  const values = ar === 0 ? [] : ar === "many" ? ["a", "b"] : [type === "number" ? "5" : "x"];
  return { prop, op, values };
}

test("every operator of every type survives a write → read roundtrip (op and values)", () => {
  for (const type of Object.keys(OPS) as FieldType[]) {
    for (const [op] of OPS[type]) {
      const c = sample(type, op);
      const expr = write(c, type);
      const back = read(expr);
      assert.ok(back, `read returned null for ${type}/${op} (wrote: ${expr})`);
      assert.equal(back.op, op, `op drifted for ${type}/${op}: wrote ${expr}, read ${JSON.stringify(back)}`);
      assert.deepEqual(back.values, c.values, `values drifted for ${type}/${op}: wrote ${expr}`);
    }
  }
});

test("read recognises the real expressions Obsidian writes", () => {
  assert.deepEqual(read('status == "done"'), { prop: "status", op: "is", values: ["done"] });
  assert.deepEqual(read('!tags.contains("x")'), { prop: "tags", op: "notContains", values: ["x"] });
  assert.deepEqual(read('file.hasTag("a", "b")'), { prop: "file.tags", op: "hasTag", values: ["a", "b"] });
  assert.deepEqual(read("priority >= 3"), { prop: "priority", op: "ge", values: ["3"] });
  assert.deepEqual(read("done == true"), { prop: "done", op: "checked", values: [] });
  assert.deepEqual(read("done != true"), { prop: "done", op: "unchecked", values: [] });
  assert.deepEqual(read("status.isEmpty()"), { prop: "status", op: "empty", values: [] });
  assert.deepEqual(read('note["a key"] == "v"'), { prop: "a key", op: "is", values: ["v"] });
});

test("read leaves an expression it does not understand as text (null)", () => {
  assert.equal(read('status == "a" and priority > 1'), null); // two conditions
  assert.equal(read("file.someUnknownMethod()"), null);
  assert.equal(read('status.contains("a", "b")'), null); // contains takes one value
});

test("write quotes strings and keeps numbers bare for number properties", () => {
  assert.equal(write({ prop: "status", op: "is", values: ["done"] }, "text"), 'status == "done"');
  assert.equal(write({ prop: "priority", op: "ge", values: ["3"] }, "number"), "priority >= 3");
  assert.equal(write({ prop: "priority", op: "is", values: ["3"] }, "text"), 'priority == "3"'); // text keeps it a string
  assert.equal(write({ prop: "file.tags", op: "hasTag", values: ["#home", "work"] }, "tags"), 'file.hasTag("home", "work")'); // a leading # dropped
});
