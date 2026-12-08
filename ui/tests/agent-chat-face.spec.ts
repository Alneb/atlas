import { test, expect, type APIRequestContext, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";

// The rendered face of an agent's terminal tab (atlas.terminal.face, the shared agent chat ui/src/lib/agent-chat): the
// Claude plugin's page side as it is, its helper a stand-in serving a conversation scripted by the test (a file in the
// vault it reads at each call), the agent `sh -c cat`, so what the face's prompt sends comes back on the terminal.
// Checked: the conversation drawn (bubbles, a read and a search folded into one line, a failed step, the files changed, the plan), the
// working bar and the mode as the transcript says them, a prompt sent while working handed to the program at once (it
// queues it itself), a sent prompt echoed at once until the transcript has it, a prompt typed into the program, Ctrl+Z in the prompt, a question with options answered marked once the answer comes, a
// conversation moved to another id redrawn from its start, and profiles in the + menu.
const H = { "x-atlas": "1" };
const DIR = ".atlas/plugins/claude"; // the test vault's agent manifest lives here: put back after
const STATE = ".chat-state.json"; // what the stand-in helper serves
const put = (request: APIRequestContext, path: string, text: string) => request.put("/api/file", { headers: H, data: { path, text } });
const read = (f: string) => readFileSync(new URL(`../../plugins/beta/claude/${f}`, import.meta.url), "utf8");

// The helper: `transcript` answers the entries past `from` (an entry's index stands in for a byte offset), holding a
// long poll a moment when there is nothing new, as the real one does.
const HELPER = `import json, os, sys, time
STATE = os.path.join(os.environ.get("ATLAS_ROOT", "."), ${JSON.stringify(STATE)})
def state():
    try:
        with open(STATE) as f: return json.load(f)
    except Exception: return {"id": "", "entries": []}
for line in sys.stdin:
    m = json.loads(line)
    p, r = m.get("params") or {}, {}
    if m["method"] == "transcript":
        s = state()
        start = int(p.get("from") or 0)
        if start >= len(s["entries"]) and p.get("wait"):
            time.sleep(0.3)
            s = state()
        es = s["entries"]
        r = {"id": s["id"], "size": len(es), "length": len(es), "skipped": 0, "restart": start > len(es), "more": False,
             "entries": es[start:] if start <= len(es) else es, "modified": int(time.time() * 1000)}
        for k in ("turn", "mode", "model", "context"):
            if k in s: r[k] = s[k]
    elif m["method"] == "usage": r = {"accounts": []}
    elif m["method"] in ("slash_commands",): r = []
    elif m["method"] == "conversations": r = {"list": []}
    print(json.dumps({"id": m["id"], "result": r}), flush=True)
`;

const T = "2026-12-01T10:00:00.000Z";
const user = (text: string) => ({ role: "user", time: T, id: "", blocks: [{ kind: "text", text }] });
const said = (text: string) => ({ role: "assistant", time: T, id: "", blocks: [{ kind: "text", text }] });
const tool = (id: string, name: string, input: Record<string, unknown>) => ({ role: "assistant", time: T, id: "", blocks: [{ kind: "tool", name, what: "", input, id }] });
const result = (id: string, text: string, error = false) => ({ role: "tool", time: T, id: "", blocks: [{ kind: "result", text, error, for: id }] });
const FIRST = [
  user("Fix the scroll in the list"),
  tool("t1", "Read", { file_path: "src/list.ts" }), result("t1", "export const list = 1;"),
  tool("t2", "Grep", { pattern: "scrollTop" }), result("t2", "src/list.ts:3"),
  said("Found it: the list jumps on **every** update."),
  tool("t3", "TodoWrite", { todos: [{ content: "Keep the scroll", status: "completed" }, { content: "Run the tests", status: "in_progress" }] }), result("t3", "ok"),
  tool("t4", "Edit", { file_path: "src/list.ts", old_string: "a\nb", new_string: "a\nc\nd" }), result("t4", "edited"),
  tool("t5", "Bash", { command: "cargo test -p list" }), result("t5", "error: 1 test failed", true),
];
const A = "0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9", B = "1b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9";
const serve = (request: APIRequestContext, s: Record<string, unknown>) => put(request, STATE, JSON.stringify(s));

let manifest = "";
test.beforeAll(async ({ request }) => {
  manifest = (await (await request.get(`/api/file?path=${encodeURIComponent(`${DIR}/plugin.toml`)}`, { headers: H })).json()).text;
  await serve(request, { id: A, turn: "working", mode: "plan", model: "claude-opus", context: 0.42, entries: FIRST });
  await put(request, `${DIR}/helper.py`, HELPER);
  for (const f of ["main.js", "view.js"]) await put(request, `${DIR}/${f}`, read(f));
  // the plugin's real manifest, its helper the stand-in, its command `sh -c cat` (the session arguments become
  // positional parameters of sh), and a profile
  const real = read("plugin.toml").replace(/\[helper\][^[]*/, `[helper]\nrun = "python3 -u \\"$ATLAS_PLUGIN_DIR/helper.py\\""\n\n`);
  await put(request, `${DIR}/plugin.toml`, `${real.trimEnd()}\n\n[settings]\ncommand = "sh -c cat"\nevery = 0\nprofiles = [{ name = "work", model = "opus" }]\n`);
});
test.afterAll(async ({ request }) => {
  await request.post("/api/plugins/claude/helper/stop", { headers: H });
  await put(request, `${DIR}/plugin.toml`, manifest);
  for (const f of [`${DIR}/main.js`, `${DIR}/view.js`, `${DIR}/helper.py`, STATE]) await request.post(`/api/fs/trash?path=${encodeURIComponent(f)}`, { headers: H });
});

async function claudeTab(page: Page) {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Control+`");
  await expect(page.locator(".xterm").first()).toBeVisible();
  await page.getByTestId("sidebar").getByRole("button", { name: "New terminal" }).click();
  // a profile is an entry of its own
  await expect(page.getByRole("menuitem", { name: /Claude · work session/ })).toBeVisible();
  await page.getByRole("menuitem", { name: /^Claude session/ }).click();
  await expect(page.locator(".term-faces")).toBeVisible({ timeout: 15_000 });
}

test("a Claude tab's rendered face draws the conversation, says the turn, and types its prompt into the program", async ({ page, request }) => {
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await claudeTab(page);
  await page.locator(".term-faces").getByRole("tab", { name: "Rendered" }).click();
  const chat = page.locator(".ac").last();
  await expect(chat.locator(".ac-you")).toContainText("Fix the scroll in the list", { timeout: 15_000 });
  await expect(chat.locator(".ac-text").filter({ hasText: "Found it" })).toBeVisible();
  // the terminal look (the default): tools named as the terminal names them, each result's first lines under it (⎿)
  await expect(chat).toHaveClass(/\bterm\b/);
  // a read and a search in a row: one line, said as the terminal says it; the failed command's error under it
  await expect(chat.locator(".ac-group")).toContainText("Read 1 file, searched for 1 pattern");
  // the parentheses of Tool(what) are drawn by CSS (around .ac-obj), so the text has the name and the object apart
  await expect(chat.locator(".ac-step.failed .ac-step-line b")).toHaveText("Bash");
  await expect(chat.locator(".ac-step.failed .ac-obj")).toHaveText("cargo test -p list");
  await expect(chat.locator(".ac-step.failed .ac-peek.failed")).toContainText("1 test failed");
  await expect(chat.locator(".ac-step.done").filter({ has: page.locator(".ac-obj", { hasText: "src/list.ts" }) }).filter({ hasText: /^Update/ }).locator(".ac-peek")).toContainText("Updated src/list.ts with 2 additions and 1 removal");
  await expect(chat.locator(".ac-changes")).toHaveCount(0); // drawn when the turn ends
  // the transcript says the turn is going: the working bar, the plan, the mode, the model and context
  await expect(chat.locator(".ac-status")).toBeVisible();
  await expect(chat.locator(".ac-stop")).toBeVisible();
  await expect(chat.locator(".ac-plan-card")).toContainText("1 of 2 done");
  await expect(chat.locator(".ac-mode")).toHaveText("plan");
  await expect(chat.locator(".ac-title small")).toHaveText("claude-opus");
  await expect(chat.locator(".ac-meter")).toContainText("42%");
  for (const scheme of ["light", "dark"] as const) { // judged in both themes (docs/guides/UI-STYLE.md)
    await page.emulateMedia({ colorScheme: scheme });
    await page.screenshot({ path: test.info().outputPath(`agent-chat-${scheme}.png`) });
  }

  // sent while it works: handed to the program at once (Claude Code queues it itself and shows it on its screen), not
  // held in the view as a chip — so it goes when Claude would queue it, not when the view decides
  const box = chat.locator(".ac-input-box");
  await box.fill("after this turn");
  await box.press("Enter");
  await expect(box).toHaveValue("");
  await expect(chat.locator(".ac-queued")).toHaveCount(0);
  await serve(request, { id: A, turn: "idle", mode: "plan", entries: [...FIRST, said("All done.")] });
  await expect(chat.locator(".ac-text").filter({ hasText: "All done." })).toBeVisible();
  await expect(chat.locator(".ac-status")).toBeHidden();
  await expect(chat.locator(".ac-changes")).toContainText("1 file changed");
  await expect(chat.locator(".ac-changes")).toContainText("+2");
  await expect(chat.locator(".ac-changes")).toContainText("−1"); // b out; a, quoted for context, neither way
  await expect(chat.locator(".ac-queued")).toHaveCount(0);
  // idle: sent at once
  await box.fill("and now this");
  await box.press("Enter");
  await expect(box).toHaveValue("");
  // the box keeps its own undo history: Ctrl+Z brings back what was just sent, Ctrl+Shift+Z clears it again
  await box.press("Control+z");
  await expect(box).toHaveValue("and now this");
  await box.press("Control+Shift+z");
  await expect(box).toHaveValue("");
  // drawn at once, before the program writes it to its transcript; gone when the transcript has it (the older one too)
  await expect(chat.locator(".ac-sending")).toHaveCount(2);
  await expect(chat.locator(".ac-sending").last()).toContainText("and now this");
  await serve(request, { id: A, turn: "idle", mode: "plan", entries: [...FIRST, said("All done."), user("and now this")] });
  await expect(chat.locator(".ac-sending")).toHaveCount(0);
  await expect(chat.locator(".ac-you").filter({ hasText: "and now this" })).toHaveCount(1);
  // both reached the program (cat says them back)
  await page.locator(".term-faces").getByRole("tab", { name: "Terminal" }).click();
  await expect(page.locator(".xterm-rows").last()).toContainText("after this turn");
  await expect(page.locator(".xterm-rows").last()).toContainText("and now this");

  // the tab moved to another conversation (/clear): drawn again from its start
  await page.locator(".term-faces").getByRole("tab", { name: "Rendered" }).click();
  await serve(request, { id: B, turn: "idle", entries: [user("A new conversation")] });
  await expect(chat.locator(".ac-you")).toHaveCount(1);
  await expect(chat.locator(".ac-you")).toContainText("A new conversation");
  expect(errs).toEqual([]);
});

test("a picture pasted into Claude's rendered prompt goes to Claude Code as its own paste does (Ctrl+V), shown until the message goes", async ({ page, request }) => {
  await serve(request, { id: A, turn: "idle", entries: [user("Look at this")] });
  await claudeTab(page);
  await page.locator(".term-faces").getByRole("tab", { name: "Rendered" }).click();
  const chat = page.locator(".ac").last();
  await expect(chat.locator(".ac-you")).toContainText("Look at this", { timeout: 15_000 });
  const box = chat.locator(".ac-input-box");
  await box.click();
  // a screenshot on the clipboard, pasted: not saved as a file nor typed as a path, but handed to the program's prompt
  await box.evaluate((el) => {
    const png = Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="), (c) => c.charCodeAt(0));
    const data = new DataTransfer();
    data.items.add(new File([png], "shot.png", { type: "image/png" }));
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await expect(chat.locator(".ac-given-pic img")).toHaveCount(1);
  await expect(chat.locator(".ac-given-pic")).toHaveAttribute("title", /\[Image #1\]/);
  await expect(box).toHaveValue("");
  // Enter with no text: the picture waiting in the program's prompt is sent; the chip goes
  await box.press("Enter");
  await expect(chat.locator(".ac-given-pic")).toHaveCount(0);
});

test("a step right after a compaction is drawn in a new turn (no 'null', no error)", async ({ page, request }) => {
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(e.message));
  const summary = { role: "summary", time: T, id: "", blocks: [{ kind: "text", text: "Earlier: the scroll fix." }] };
  await serve(request, { id: A, turn: "idle", entries: [user("Go on"), said("Sure."), summary,
    tool("c1", "Read", { file_path: "src/list.ts" }), result("c1", "x"), tool("c2", "Bash", { command: "make build" }), result("c2", "a")] });
  await claudeTab(page);
  await page.locator(".term-faces").getByRole("tab", { name: "Rendered" }).click();
  const chat = page.locator(".ac").last();
  await expect(chat.locator(".ac-compact")).toBeVisible({ timeout: 15_000 });
  await expect(chat.locator(".ac-group")).toContainText("Read 1 file");
  // a command that does not fold into the Explored group (unlike `ls`): its own step, on the rail of the new turn —
  // the path where a step after a compaction was lost and its rail appended as the text "null"
  await expect(chat.locator(".ac-step").filter({ hasText: "make build" })).toBeVisible();
  expect(await chat.innerText()).not.toMatch(/^null$/m); // the lost rail was appended as the text "null"
  expect(errs).toEqual([]);
});

test("a question with options is drawn as cards and the chosen one is marked once the answer comes (omp's form answer: a value, keyed by the field)", async ({ page, request }) => {
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(e.message));
  const ask = tool("q1", "ask", { questions: [{ id: "route", header: "Route", question: "Which way?", multiSelect: false,
    recommended: 0, options: [{ label: "Buy used, keep it", value: "used_keep" }, { label: "Returnable, then return", value: "returnable_open" }] }] });
  // omp reports the field's value, not the shown label: matched to the option by its value
  const answered = result("q1", 'User answers:\n{\n  "route": "returnable_open"\n}');
  await serve(request, { id: A, turn: "idle", entries: [user("Help me decide"), ask, answered] });
  await claudeTab(page);
  await page.locator(".term-faces").getByRole("tab", { name: "Rendered" }).click();
  const chat = page.locator(".ac").last();
  await expect(chat.locator(".ac-q")).toContainText("Which way?", { timeout: 15_000 });
  await expect(chat.locator(".ac-q-opt").filter({ hasText: "Buy used, keep it" })).toBeVisible();
  // the one omp picked is marked, the other is not
  await expect(chat.locator(".ac-q-opt.chosen")).toHaveText(/Returnable, then return/);
  await expect(chat.locator(".ac-q-opt").filter({ hasText: "Buy used, keep it" })).not.toHaveClass(/chosen/);
  expect(errs).toEqual([]);
});

test("a message the program holds for its turn (typed in its terminal while it works) is shown waiting, from its screen", async ({ page, request }) => {
  await serve(request, { id: A, turn: "working", entries: [user("Read the runs")] });
  await claudeTab(page);
  // Claude Code's queue as it draws it: the message after "❯", its hint below (here echoed by the stand-in's `cat`)
  await page.locator(".xterm").last().click();
  await page.keyboard.type("❯ why are all runs on\n  ctrl+x ctrl+s to send now");
  await page.locator(".term-faces").getByRole("tab", { name: "Rendered" }).click();
  const chat = page.locator(".ac").last();
  const held = chat.locator(".ac-queued").filter({ hasText: "Waiting in Claude" });
  await expect(held.first()).toContainText("why are all runs on", { timeout: 15_000 });
  await expect(held.first().getByRole("button", { name: "↑" })).toBeVisible();
});
