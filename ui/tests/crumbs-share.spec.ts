import { test, expect } from "@playwright/test";
import { openFile } from "./open";
const H = { "x-atlas": "1" };

// A note's path header (PathCrumbs): Share lists the copy rows then the plugins' tab rows (Export…, Print), and ⋯
// opens the tab's own menu — the same rows as a right-click on the tab, not a second menu.
test("path header: Share copies a link, ⋯ is the tab's menu", async ({ page, request, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await request.put("/api/file", { headers: H, data: { path: "notes/shared note.md", text: "# Shared\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "shared note.md");
  await page.getByTestId("crumbs-share").click();
  const menu = page.locator("[role=menu]").last();
  await expect(menu).toContainText("Copy Markdown link");
  await menu.getByText("Copy Markdown link").click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("[shared note](notes/shared%20note.md)");
  await page.getByTestId("crumbs-more").click();
  const more = page.locator("[role=menu]").last();
  await expect(more).toContainText("Rename file…");
  await expect(more).toContainText("Move to Trash…");
});

// The bookmark toggle: one click lists the file in the vault's bookmarks (.atlas/bookmarks.yaml, the sidebar's list),
// the filled mark says so, a second click takes it out again.
test("path header: the bookmark toggle adds and removes the file", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "notes/marked note.md", text: "# Marked\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "marked note.md");
  const mark = page.getByTestId("crumbs-bookmark");
  await expect(mark).toHaveAttribute("aria-pressed", "false");
  await mark.click();
  await expect(mark).toHaveAttribute("aria-pressed", "true");
  const file = async () => (await (await request.get("/api/file?path=.atlas/bookmarks.yaml", { headers: H })).json()).text as string;
  await expect.poll(file).toContain("notes/marked note.md");
  await mark.click();
  await expect(mark).toHaveAttribute("aria-pressed", "false");
  await expect.poll(file).not.toContain("notes/marked note.md");
});
