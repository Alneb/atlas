// Unit tests for the Markdown line-walk helpers that readers share: fenced-code detection (ui/src/lib/fence-walk.ts),
// the Tasks plugin's field markers (ui/src/lib/task-fields.ts), and local-day formatting (ui/src/lib/local-day.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { fences } from "../src/lib/fence-walk.ts";
import { DATE_MARKS, DUE, fieldPattern } from "../src/lib/task-fields.ts";
import { localDay, localMinute } from "../src/lib/local-day.ts";

/** Which lines a fresh fence walk calls code. */
const codeFlags = (lines: string[]): boolean[] => { const f = fences(); return lines.map((l) => f.code(l)); };

test("fences marks a fence and its contents, and reopens after closing", () => {
  assert.deepEqual(codeFlags(["```", "x = 1", "```", "prose"]), [true, true, true, false]);
  assert.deepEqual(codeFlags(["```js", "code", "```"]), [true, true, true]);
});

test("a longer fence is not closed by a shorter run of the same mark (nesting)", () => {
  // ```` stays open through an inner ```; only the matching ```` closes it
  assert.deepEqual(
    codeFlags(["````", "```js", "code", "```", "still", "````", "out"]),
    [true, true, true, true, true, true, false],
  );
});

test("a tilde fence is not closed by backticks, and vice versa", () => {
  assert.deepEqual(codeFlags(["~~~", "```", "~~~", "out"]), [true, true, true, false]);
});

test("4+ spaces of indent is an indented code block, not a fence", () => {
  // the fence is over-indented, so it does not open a fenced block; the walk does not treat it as a fence line
  assert.deepEqual(codeFlags(["    ```", "text"]), [false, false]);
});

test("DATE_MARKS maps every due/scheduled/start marker", () => {
  assert.equal(DATE_MARKS["📅"], "due");
  assert.equal(DATE_MARKS["📆"], "due");
  assert.equal(DATE_MARKS["⏳"], "scheduled");
  assert.equal(DATE_MARKS["🛫"], "start");
  assert.equal(DATE_MARKS["✅"], "done");
});

test("DUE finds a due date behind any of its markers", () => {
  assert.equal("read it 📅 2024-03-04".match(DUE)?.[1], "2024-03-04");
  assert.equal("x 🗓 2025-12-31".match(DUE)?.[1], "2025-12-31");
  assert.equal("no date here".match(DUE), null);
});

test("fieldPattern captures date, priority and recurrence fields", () => {
  const text = "task ⏫ 📅 2024-01-02 🔁 every week #tag";
  const got = [...text.matchAll(fieldPattern("every\\b"))].map((m) => m[1] ?? m[3] ?? m[4]);
  assert.deepEqual(got, ["⏫", "📅", "every week"]);
});

test("localDay / localMinute format the local calendar day, not UTC", () => {
  const d = new Date(2024, 0, 5, 9, 7); // 2024-01-05 09:07 local
  assert.equal(localDay(d), "2024-01-05");
  assert.equal(localMinute(d), "2024-01-05T09:07");
});
