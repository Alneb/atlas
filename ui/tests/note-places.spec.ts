import { test, expect, type Page } from "@playwright/test";
import { openFile } from "./open";

// A file opens at the caret and scroll it was left at, not at its top (lib/editor/places.ts).
const H = { "x-atlas": "1" };

async function open(page: Page, name: string) {
  await openFile(page, `${name}.md`);
  await expect(page.locator(".dv-active-group .cm-editor.cm-focused")).toBeVisible();
}

test("a note opens where it was left", async ({ page, request }) => {
  const text = "# Long\n\n" + Array.from({ length: 300 }, (_, i) => `line ${i + 1}`).join("\n\n") + "\n";
  await request.put("/api/file", { headers: H, data: { path: "notes/long-place.md", text } });
  await page.goto("/");
  await open(page, "long-place");
  await page.keyboard.press("Control+End"); // the empty line after the last
  await page.keyboard.press("ArrowUp");
  await expect(page.locator(".cm-activeLine")).toContainText("line 300");
  await page.keyboard.press("Control+w");
  await expect(page.locator(".dv-tab", { hasText: "long-place" })).toHaveCount(0);
  await open(page, "long-place");
  await expect(page.locator(".cm-activeLine")).toContainText("line 300");
  await expect(page.locator(".cm-line", { hasText: /^line 300$/ })).toBeInViewport();
});

test("a jump and a close in the same moment: the note opens at the caret, not at the old top", async ({ page, request }) => {
  const text = "# Quick\n\n" + Array.from({ length: 300 }, (_, i) => `line ${i + 1}`).join("\n\n") + "\n";
  await request.put("/api/file", { headers: H, data: { path: "notes/quick-place.md", text } });
  await page.goto("/");
  await open(page, "quick-place");
  // both keys in one task, so no frame is drawn between them
  await page.evaluate(() => {
    const at = document.activeElement!;
    for (const [key, keyCode] of [["End", 35], ["w", 87]] as const) at.dispatchEvent(new KeyboardEvent("keydown", { key, code: key === "w" ? "KeyW" : key, keyCode, ctrlKey: true, bubbles: true, cancelable: true } as KeyboardEventInit));
  });
  await expect(page.locator(".dv-tab", { hasText: "quick-place" })).toHaveCount(0);
  await open(page, "quick-place");
  await expect(page.locator(".cm-line", { hasText: /^line 300$/ })).toBeInViewport();
});
