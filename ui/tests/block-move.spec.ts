import { test, expect, type Page } from "@playwright/test";
import { shownName } from "../src/lib/paths";

// Movable blocks (editor/block-handles.ts): Alt+Shift+↑/↓ move the caret's block past its neighbour, a list item with
// the lines under it; with `[editor] block_handles` a handle beside the block under the pointer drags it elsewhere.
// The `+` beside it starts a block under it with the `/` menu open; the handle's menu turns a block into another kind.
// And the `/` menu's Properties entry makes the frontmatter. Every move is one undo.
const H = { "x-atlas": "1" };
const NOTE = "# Moves\n\nFirst paragraph.\n\n- one\n  - under one\n- two\n\nLast paragraph.\n";
const read = async (page: Page, path: string) => ((await (await page.request.get(`/api/file?path=${encodeURIComponent(path)}`, { headers: H })).json()) as { text: string }).text;

async function open(page: Page, path: string, handles: boolean) {
  await page.route("**/api/config", async (route) => {
    if (route.request().method() !== "GET") return route.continue();
    const res = await route.fetch(), body = await res.json();
    body.config.editor.block_handles = handles;
    body.config.vim = false;
    await route.fulfill({ response: res, json: body });
  });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Control+p");
  await page.keyboard.type(path.split("/").pop()!);
  await expect(page.getByTestId("palette").getByText(shownName(path)).first()).toBeVisible();
  await page.keyboard.press("Enter");
  const ed = page.locator(".dv-active-group .cm-editor").first();
  await ed.waitFor();
  return ed;
}

test.afterAll(async ({ request }) => {
  for (const p of ["keys", "drag", "props", "turn"]) await request.post(`/api/fs/trash?path=${encodeURIComponent(`moves/${p}.md`)}`, { headers: H });
});

test("Alt+Shift+arrows move the caret's block, a list item with what is under it, one undo each", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "moves/keys.md", text: NOTE } });
  const ed = await open(page, "moves/keys.md", false);
  await ed.locator(".cm-line", { hasText: "two" }).click();
  await page.keyboard.press("Alt+Shift+ArrowUp");
  await expect.poll(() => read(page, "moves/keys.md")).toContain("- two\n- one\n  - under one\n");
  await page.keyboard.press("Alt+Shift+ArrowUp"); // past the paragraph: set apart by a blank line
  await expect.poll(() => read(page, "moves/keys.md")).toBe("# Moves\n\n- two\n\nFirst paragraph.\n\n- one\n  - under one\n\nLast paragraph.\n");
  await page.keyboard.press("Control+z");
  await expect.poll(() => read(page, "moves/keys.md")).toContain("First paragraph.\n\n- two\n- one\n");
  await expect(ed.locator(".cm-block-handle")).toHaveCount(0); // the handles are off by default
});

test("the handle drags a block to where the line shows, and its click opens the block's menu", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "moves/drag.md", text: NOTE } });
  const ed = await open(page, "moves/drag.md", true);
  const last = ed.locator(".cm-line", { hasText: "Last paragraph." });
  await last.hover();
  const handle = ed.locator(".cm-block-handle.shown");
  await expect(handle).toBeVisible();
  const to = await ed.locator(".cm-line", { hasText: "First paragraph." }).boundingBox();
  const from = await handle.boundingBox();
  await page.mouse.move(from!.x + 5, from!.y + 5);
  await page.mouse.down();
  await page.mouse.move(from!.x + 5, to!.y + 2, { steps: 8 }); // the upper half of "First paragraph.": before it
  await expect(ed.locator(".cm-block-drop.shown")).toBeVisible();
  await page.mouse.up();
  await expect.poll(() => read(page, "moves/drag.md")).toBe("# Moves\n\nLast paragraph.\n\nFirst paragraph.\n\n- one\n  - under one\n- two\n");
  // a click without a drag: the menu
  await ed.locator(".cm-line", { hasText: "First paragraph." }).hover();
  await ed.locator(".cm-block-handle.shown").click();
  await expect(page.getByRole("menuitem", { name: /Copy link to block/ })).toBeVisible();
  await page.keyboard.press("Escape");
});

test("the + adds a block under it with the / menu open, and Turn into changes the block's kind", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "moves/turn.md", text: NOTE } });
  const ed = await open(page, "moves/turn.md", true);
  await ed.locator(".cm-line", { hasText: "First paragraph." }).hover();
  await ed.locator(".cm-block-plus.shown").click();
  await expect(page.locator(".cm-tooltip-autocomplete")).toBeVisible(); // the `/` menu, on the new block
  await page.keyboard.type("to-do");
  await expect(page.locator(".cm-tooltip-autocomplete li[aria-selected]")).toContainText("To-do");
  await page.waitForTimeout(120); // CodeMirror ignores Enter for 75 ms after a list opens
  await page.keyboard.press("Enter");
  await page.keyboard.type("Added");
  await expect.poll(() => read(page, "moves/turn.md")).toContain("First paragraph.\n\n- [ ] Added\n\n- one");
  await page.keyboard.press("Escape"); // the task's own suggestions (due, priority…), over the lines below
  // under a list item the + makes the next item, no menu
  await ed.locator(".cm-line", { hasText: "two" }).hover();
  await ed.locator(".cm-block-plus.shown").click();
  await page.keyboard.type("three");
  await expect.poll(() => read(page, "moves/turn.md")).toContain("- two\n- three\n");
  // Turn into: the paragraph becomes a callout, its words kept, one undo
  await ed.locator(".cm-line", { hasText: "Last paragraph." }).hover();
  await ed.locator(".cm-block-handle.shown").click();
  await page.getByRole("menuitem", { name: /Turn into/ }).hover();
  await page.getByRole("menuitem", { name: /Callout: tip/ }).click();
  await expect.poll(() => read(page, "moves/turn.md")).toContain("> [!tip]\n> Last paragraph.\n");
  await page.keyboard.press("Control+z");
  await expect.poll(() => read(page, "moves/turn.md")).toMatch(/\n\nLast paragraph\.\n$/);
});

test("/ Properties makes the frontmatter and puts the caret in it", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "moves/props.md", text: "Body text.\n" } });
  const ed = await open(page, "moves/props.md", false);
  await ed.locator(".cm-line", { hasText: "Body text." }).click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await page.keyboard.type("/propert");
  await expect(page.locator(".cm-tooltip-autocomplete")).toContainText("Properties");
  await page.waitForTimeout(120); // CodeMirror ignores Enter for 75 ms after a list opens
  await page.keyboard.press("Enter");
  await page.keyboard.type("status: draft");
  await expect.poll(() => read(page, "moves/props.md")).toBe("---\nstatus: draft\n---\nBody text.\n\n");
});

// A fenced code block's Copy button copies the code between the fences, not the fences or the caret's place.
test("a code block's Copy button copies its code alone", async ({ page, request, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await request.put("/api/file", { headers: H, data: { path: "moves/code.md", text: "Before.\n\n```js\nconst a = 1;\nconst b = 2;\n```\n\nAfter.\n" } });
  const ed = await open(page, "moves/code.md", false);
  const copy = ed.locator(".cm-code-copy");
  await expect(copy).toHaveCount(1);
  await copy.click();
  await expect(copy).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("const a = 1;\nconst b = 2;");
  await request.post(`/api/fs/trash?path=${encodeURIComponent("moves/code.md")}`, { headers: H });
});
