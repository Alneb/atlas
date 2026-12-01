import { test, expect } from "@playwright/test";

// A note can be deleted from its tab: the tab's menu moves it to the Trash.
const H = { "x-atlas": "1" };

test("a note's tab moves it to the Trash, after a yes, and closes", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "notes/to-trash-from-tab.md", text: "# Bye\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Control+p");
  await page.keyboard.type("to-trash-from-tab");
  await expect(page.getByTestId("palette").getByText(/to-trash-from-tab/).first()).toBeVisible();
  await page.keyboard.press("Enter");
  const tab = page.getByTestId("sidebar").locator(".tab", { hasText: "to-trash-from-tab" });
  await expect(tab).toHaveCount(1);
  await tab.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Move to Trash…" }).click();
  await page.getByTestId("palette").getByText("Move notes/to-trash-from-tab.md to the Trash").click();
  await expect(tab).toHaveCount(0);
  await expect.poll(async () => (await request.get("/api/file?path=notes/to-trash-from-tab.md", { headers: H })).status()).toBe(404);
});

// The vault's trash (`.atlas/trash/<stamp>/<path>`; the tests' deletes go there, ATLAS_VAULT_TRASH): the Trash view
// lists what went there by its old path and Restore puts it back.
test("the Trash view lists a deleted note by its old path and restores it there", async ({ page, request }) => {
  const stamp = Date.now().toString(36); // its own name each attempt: a retry finds its own item, not the last one's
  const path = `notes/restore-me-${stamp}.md`;
  await request.put("/api/file", { headers: H, data: { path, text: "# Back\n" } });
  expect((await request.post(`/api/fs/trash?path=${encodeURIComponent(path)}`, { headers: H })).ok()).toBe(true);
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Control+p");
  await page.keyboard.type(">Trash: show");
  await page.keyboard.press("Enter");
  const view = page.getByTestId("trash-view");
  await view.getByLabel("Filter the trash").fill(`restore-me-${stamp}`);
  const row = view.locator(".row", { hasText: path });
  await expect(row).toHaveCount(1);
  await row.hover();
  await row.getByRole("button", { name: "Restore", exact: true }).click();
  await expect.poll(async () => (await request.get(`/api/file?path=${encodeURIComponent(path)}`, { headers: H })).status()).toBe(200);
  await expect(row).toHaveCount(0);
  await request.post(`/api/fs/trash?path=${encodeURIComponent(path)}`, { headers: H });
});
