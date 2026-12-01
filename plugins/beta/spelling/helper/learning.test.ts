// The vault's learning (ui/src/lib/editor/vault-count.ts, shared with the Predictor): a helper that is down is not asked
// note by note for the rest of the vault, and a transcript-sized note is not learnt from (prose.ts LEARN_MAX).
import { test } from "node:test";
import assert from "node:assert/strict";
import { vaultCounter } from "../../../../ui/src/lib/editor/vault-count";
import { LEARN_MAX, withoutLongRuns } from "../../../../ui/src/lib/editor/prose";

test("a helper that fails on every note is asked a handful of times, not once per note", async () => {
  let calls = 0;
  const c = vaultCounter<number>(async () => { calls++; throw new Error("left stopped"); }, () => {}, "test");
  const notes = Array.from({ length: 2000 }, (_, i) => `n${i}.md`);
  await c.countAll(notes);
  assert.ok(calls < 60, `${calls} calls`); // the first chunk split down to three single notes, then nothing
  await c.count(["saved.md"]);
  assert.ok(calls < 60, "a saved note is not asked for either");
});

test("one bad note costs only itself; the counting goes on", async () => {
  const seen: string[] = [];
  const c = vaultCounter<number>(async (paths) => {
    if (paths.includes("bad.md")) throw new Error("too slow");
    seen.push(...paths);
    return Object.fromEntries(paths.map((p) => [p, 1]));
  }, () => {}, "test");
  const notes = Array.from({ length: 100 }, (_, i) => (i === 7 ? "bad.md" : `n${i}.md`));
  await c.countAll(notes);
  assert.equal(seen.length, 99);
  assert.ok(c.counted);
});

test("a transcript-sized note is past LEARN_MAX, a long chapter is not", () => {
  const sentence = "The quick brown fox jumps over the lazy dog. ";
  assert.ok(withoutLongRuns(sentence.repeat(100_000), false).length > LEARN_MAX); // 4.5 MB
  assert.ok(withoutLongRuns(sentence.repeat(1_000), false).length < LEARN_MAX); // 45 kB
});
