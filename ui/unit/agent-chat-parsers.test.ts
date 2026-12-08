// Unit tests for the agent-chat pure parsers (ui/src/lib/agent-chat/tools.ts): the shape heuristics that turn a tool
// call, a program's screen and an answer into what the chat draws. These functions touch no DOM, so they run under
// node's test runner with type stripping — fast, and without a browser (the DOM rendering is covered by the Playwright
// face spec, ui/tests/agent-chat-face.spec.ts). Run: node --experimental-strip-types --test ui/unit/*.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  askAnswers, changesOf, cleanUser, commandLine, harnessEvents, headline, kindOf, patchFiles, screenMenu, screenQueue, stripAnsi,
} from "../src/lib/agent-chat/tools.ts";

test("stripAnsi drops CSI, OSC and stray control bytes", () => {
  assert.equal(stripAnsi("\x1b[31mred\x1b[0m"), "red");
  assert.equal(stripAnsi("\x1b]0;title\x07body"), "body");
  assert.equal(stripAnsi("a\x00b\x7fc"), "abc");
});

test("commandLine unwraps a shell argv to the script it runs", () => {
  assert.equal(commandLine(["bash", "-lc", "echo hi | wc -l"]), "echo hi | wc -l");
  assert.equal(commandLine(["ls", "-la"]), "ls -la");
  assert.equal(commandLine("git status"), "git status");
});

test("kindOf classifies by shape, not tool name", () => {
  assert.equal(kindOf("Bash", { command: "npm run build" }), "command");
  assert.equal(kindOf("Bash", { command: "ls -la" }), "read"); // a looking command folds with reads
  assert.equal(kindOf("Edit", { old_string: "a", new_string: "b" }), "edit");
  assert.equal(kindOf("Write", { content: "x", file_path: "a.md" }), "write");
  assert.equal(kindOf("apply_patch", { input: "*** Begin Patch\n*** End Patch" }), "patch");
  assert.equal(kindOf("Read", { file_path: "a.md" }), "read");
  assert.equal(kindOf("Grep", { pattern: "foo" }), "search");
  assert.equal(kindOf("WebFetch", { url: "https://x" }), "web");
  assert.equal(kindOf("TodoWrite", { todos: [] }), "plan");
  assert.equal(kindOf("AskUserQuestion", { questions: [{ options: [{ label: "a" }] }] }), "ask");
  assert.equal(kindOf("Task", { prompt: "do it", subagent_type: "x" }), "agent");
  assert.equal(kindOf("whatever", {}), "other");
});

test("changesOf counts a written file's lines without a phantom trailing line", () => {
  // the bug this guards: "a\nb\nc\n" is three lines, not four (the empty segment after the last \n is not a line)
  assert.deepEqual(changesOf({ content: "a\nb\nc\n", path: "x.md" }), [{ path: "x.md", added: 3, removed: 0 }]);
  assert.equal(changesOf({ content: "a\nb\nc", path: "x.md" })[0].added, 3);
  assert.equal(changesOf({ content: "", path: "x.md" })[0].added, 0);
  assert.equal(changesOf({ content: "a\n\n", path: "x.md" })[0].added, 2); // a genuine blank line still counts
});

test("changesOf diffs an edit, context lines counting neither way", () => {
  // old "a\nb" -> new "a\nc": b out, c in, a (context) neither
  assert.deepEqual(changesOf({ old_string: "a\nb", new_string: "a\nc", path: "x.md" }), [{ path: "x.md", added: 1, removed: 1 }]);
  // several edits sum
  const several = changesOf({ edits: [{ old_string: "a", new_string: "b" }, { old_string: "c", new_string: "" }], path: "x.md" });
  assert.equal(several[0].added, 1);
  assert.equal(several[0].removed, 2);
});

test("headline gives each tool kind its verb and object", () => {
  assert.deepEqual(headline("Bash", "command", { command: ["bash", "-lc", "make"] }, ""), { verb: "Ran", object: "make" });
  assert.deepEqual(headline("Read", "read", { file_path: "notes/x.md" }, ""), { verb: "Read", object: "notes/x.md" });
  assert.deepEqual(headline("Edit", "edit", { file_path: "a.ts" }, ""), { verb: "Edited", object: "a.ts" });
  assert.deepEqual(headline("TodoWrite", "plan", { todos: [{}, {}, {}] }, ""), { verb: "Planned", object: "3 steps" });
  const patch = "*** Begin Patch\n*** Update File: a.ts\n+x\n*** End Patch";
  assert.deepEqual(headline("apply_patch", "patch", { patch }, ""), { verb: "Changed", object: "a.ts" });
  assert.equal(headline("Grep", "search", { pattern: "foo" }, "").object, "foo");
  assert.equal(headline("x", "other", undefined, "fallback").object, "fallback"); // unknown kind falls back to `what`
});

test("harnessEvents pulls task notifications out of an injected user turn", () => {
  const text = "before <task-notification><summary>Build done</summary><status>ok</status><result>42 passed</result></task-notification> after";
  assert.deepEqual(harnessEvents(text), [{ summary: "Build done", status: "ok", detail: "42 passed" }]);
  assert.deepEqual(harnessEvents("nothing here"), []);
  assert.equal(harnessEvents("<task-notification></task-notification>")[0].summary, "A background task reported back");
});

test("patchFiles reads an apply_patch, a move folded into the path", () => {
  const p = "*** Begin Patch\n*** Update File: a.ts\n*** Move to: b.ts\n@@\n-old\n+new\n*** End Patch";
  assert.deepEqual(patchFiles(p), [{ verb: "Update", path: "a.ts → b.ts", lines: ["@@", "-old", "+new"] }]);
  assert.deepEqual(changesOf({ patch: p }), [{ path: "a.ts → b.ts", added: 1, removed: 1 }]);
});

test("askAnswers reads omp's JSON form answer, keyed by the fields' ids", () => {
  const a = askAnswers('User answers:\n{"color":"red","size":["S","M"]}', ["Pick a color", "Pick sizes"], ["color", "size"]);
  assert.equal(a.get("Pick a color"), "red");
  assert.equal(a.get("Pick sizes"), "S, M"); // an array is joined
});

test("askAnswers reads omp's single select / custom input", () => {
  assert.equal(askAnswers("User selected: Buy it", ["What next?"]).get("What next?"), "Buy it");
  assert.equal(askAnswers("User provided custom input: keep looking", ["What next?"]).get("What next?"), "keep looking");
});

test("askAnswers reads Claude's answered form, each answer to the next question's start", () => {
  const a = askAnswers('The user answered: "Q1"="yes", "Q2"="no, not that"', ["Q1", "Q2"]);
  assert.equal(a.get("Q1"), "yes");
  assert.equal(a.get("Q2"), "no, not that");
});

test("screenMenu reads a permission menu, and ignores a numbered list in prose", () => {
  const menu = [
    "│ Do you want to allow Bash?            │",
    "│                                        │",
    "│ ❯ 1. Yes                               │",
    "│   2. Yes, and don't ask again          │",
    "│   3. No, tell Claude what to do        │",
    "│                                        │",
    "│ Enter to confirm · Esc to cancel       │",
  ];
  const m = screenMenu(menu);
  assert.ok(m);
  assert.equal(m.question, "Do you want to allow Bash?");
  assert.equal(m.options.length, 3);
  assert.equal(m.options[0].on, true);
  assert.equal(m.options[0].label, "Yes");
  // a numbered list in the agent's own text is not a menu (no footer, no "Yes")
  assert.equal(screenMenu(["Steps:", "1. first", "2. second", "3. third"]), null);
});

test("screenQueue reads Claude's held message(s) and its send-now chord", () => {
  const one = screenQueue(["❯ check the build too", "  ctrl+x ctrl+s to send now"]);
  assert.ok(one);
  assert.deepEqual(one.texts, ["check the build too"]);
  assert.equal(one.sendNow, "\x18\x13"); // ctrl-x ctrl-s
  const multi = screenQueue(["❯ first", "❯ second", "  wrapped", "  ctrl+x ctrl+s to send now"]);
  assert.deepEqual(multi.texts, ["first", "second wrapped"]);
  assert.equal(screenQueue(["just some output", "no queue here"]), null);
});

test("cleanUser unwraps a slash command and keeps captured output as a fence", () => {
  const u = "<command-name>/compact</command-name>\n<command-message>compact</command-message>\n<command-args></command-args>\n<local-command-stdout>done</local-command-stdout>";
  const out = cleanUser(u);
  assert.match(out, /^`\/compact`/);
  assert.match(out, /```output\ndone\n```/); // an `output` fence: the view draws it as a quiet line, not a code box
  // a system-reminder the person never typed is dropped
  assert.equal(cleanUser("<system-reminder>ignore me</system-reminder>hi"), "hi");
});
