import { test, expect, type Page } from "@playwright/test";
import { openFile } from "./open";

// "A classic formatting bar for markdown (bold, lists, headings, link, table, to-do), optional":
// `[editor] format_bar`. Off by default; on, its buttons do what the keys do and the text keeps the keys.
const lastLine = (page: Page) => page.evaluate(() => (window as unknown as { __atlas: { editor(): { text: string } | null } }).__atlas.editor()?.text.trimEnd().split("\n").pop() ?? "");
const text = (page: Page) => page.evaluate(() => (window as unknown as { __atlas: { editor(): { text: string } | null } }).__atlas.editor()?.text ?? "");

async function note(page: Page, bar: boolean) {
  await page.route("**/api/config", async (route) => {
    if (route.request().method() !== "GET") return route.continue();
    const res = await route.fetch(), body = await res.json();
    body.config.editor.format_bar = bar;
    await route.fulfill({ response: res, json: body });
  });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "hubbard.md");
  await page.locator(".cm-content").click();
  await page.keyboard.press("Escape");
}

test("the formatting bar is off unless asked for", async ({ page }) => {
  await note(page, false);
  await expect(page.getByTestId("format-bar")).toHaveCount(0);
});

test("the formatting bar: heading, list, numbered, quote, to-do, bold, code and a table, the keys staying in the text", async ({ page }) => {
  await note(page, true);
  const bar = page.getByTestId("format-bar");
  await page.keyboard.type("Gosome words"); // vim: a new last line, insert mode
  const press = (name: string) => bar.getByRole("button", { name, exact: true }).click();
  // the heading button opens the levels (Editing Toolbar's menu); the key still cycles
  const heading = async (level: string) => { await press("Heading: a level, or normal text"); await page.getByRole("menuitem", { name: level }).click(); };
  await heading("Heading 4");
  await expect.poll(() => lastLine(page)).toBe("#### some words");
  await heading("Normal text");
  await expect.poll(() => lastLine(page)).toBe("some words");
  await heading("Heading 2");
  await expect.poll(() => lastLine(page)).toBe("## some words");
  await press("List");
  await expect.poll(() => lastLine(page)).toBe("- some words");
  await press("Numbered list");
  await expect.poll(() => lastLine(page)).toBe("1. some words");
  await press("Quote");
  await expect.poll(() => lastLine(page)).toBe("> some words");
  await press("Quote");
  await expect.poll(() => lastLine(page)).toBe("some words");
  await press("To-do (again: done)");
  await expect.poll(() => lastLine(page)).toBe("- [ ] some words");
  // the keyboard is still in the text: type on, select the word, make it bold with the button
  await page.keyboard.type(" more");
  await page.keyboard.press("Control+Shift+ArrowLeft");
  await press("Bold");
  await expect.poll(() => lastLine(page)).toBe("- [ ] some words **more**");
  await press("Code");
  await expect.poll(() => lastLine(page)).toContain("`");
  await press("Insert a table");
  await expect.poll(() => text(page)).toContain("| Column | Column |\n| --- | --- |\n|  |  |");
  // the note is shared by the specs: do not leave an open to-do in it (Today's list is counted elsewhere)
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  await expect.poll(() => lastLine(page)).not.toContain("[ ]");
});

// Callouts from the bar (the Note and Question buttons, and Callout… with its menu of types), as Obsidian writes them;
// again on a callout: plain lines. Highlight wraps the selection in ==.
test("the bar's callouts and highlight", async ({ page }) => {
  await note(page, true);
  const bar = page.getByTestId("format-bar");
  await page.keyboard.type("Goa question"); // vim: a new last line, insert mode
  const press = (name: string) => bar.getByRole("button", { name, exact: true }).click();
  await press("Question callout");
  await expect.poll(() => text(page)).toContain("> [!question]\n> a question");
  await press("Question callout");
  await expect.poll(() => lastLine(page)).toBe("a question");
  await press("Callout…");
  await page.getByRole("menuitem", { name: "Theorem" }).click();
  await expect.poll(() => text(page)).toContain("> [!theorem]\n> a question");
  await press("Callout…");
  await page.getByRole("menuitem", { name: "Theorem" }).click(); // on a callout: back to plain lines
  await page.keyboard.press("End");
  await page.keyboard.press("Control+Shift+ArrowLeft");
  await press("Highlight (==text==)");
  await expect.poll(() => lastLine(page)).toBe("a ==question==");
  for (let i = 0; i < 6; i++) await page.keyboard.press("Control+z");
});
