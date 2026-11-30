import { test, expect } from "@playwright/test";

// A vault row dragged out of the app is a file to the desktop: `text/uri-list` (file://, the vault being on this
// computer) for Linux file managers, `DownloadURL` for Chromium (WebView2 on Windows); inside the app, the path.
test("a file row dragged from the tree carries the path, a file:// URI and a download URL", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Meta+Shift+f"); // the Files pane
  await page.locator('.row.is-dir[data-path="notes"]').first().click(); // opened
  const row = page.locator('.row[data-path="notes/hubbard.md"]').first();
  await row.waitFor();
  const got = await row.evaluate((el) => {
    const dt = new DataTransfer();
    el.dispatchEvent(new DragEvent("dragstart", { dataTransfer: dt, bubbles: true, cancelable: true }));
    return { path: dt.getData("application/x-atlas-path"), text: dt.getData("text/plain"), uri: dt.getData("text/uri-list"), dl: dt.getData("DownloadURL") };
  });
  expect(got.path).toBe("notes/hubbard.md");
  expect(got.text).toBe("notes/hubbard.md");
  expect(got.uri).toMatch(/^file:\/\/\/.+\/notes\/hubbard\.md$/);
  expect(got.dl).toMatch(/^application\/octet-stream:hubbard\.md:http:\/\/127\.0\.0\.1:\d+\/api\/raw\?path=notes%2Fhubbard\.md$/);
  // the file:// URI names the real file: the server serves the same bytes under /api/raw
  const raw = await (await page.request.get(got.dl.split(":").slice(2).join(":"))).text();
  expect(raw.length).toBeGreaterThan(0);
});

test("a folder row dragged out carries its file:// URI but no download", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Meta+Shift+f");
  const row = page.locator('.row.is-dir[data-path="notes"]').first();
  await row.waitFor();
  const got = await row.evaluate((el) => {
    const dt = new DataTransfer();
    el.dispatchEvent(new DragEvent("dragstart", { dataTransfer: dt, bubbles: true, cancelable: true }));
    return { uri: dt.getData("text/uri-list"), dl: dt.getData("DownloadURL") };
  });
  expect(got.uri).toMatch(/^file:\/\/\/.+\/notes$/);
  expect(got.dl).toBe("");
});

// Inside the app: a file row dropped in a note's middle is its link there (as Obsidian), dropped within the pane's edge
// strip it opens beside, split — and then the note does not take it as a link as well (lib/drop-edge.ts).
test("a file row dropped in a note links it; dropped at the pane's edge it opens there, split", async ({ page, request }) => {
  const H = { "x-atlas": "1" };
  await request.put("/api/file", { headers: H, data: { path: "notes/drop-here.md", text: "# Drop here\n\nfirst line\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Control+p");
  await page.keyboard.type("drop-here");
  await page.keyboard.press("Enter");
  await expect(page.locator(".cm-content", { hasText: "first line" })).toBeVisible();
  await page.keyboard.press("Meta+Shift+f"); // the Files pane
  // opened only when it is closed: a click on an open folder (left open by another spec of the shared vault) closes it
  const folder = page.locator('.row.is-dir[data-path="notes"]').first();
  await folder.waitFor();
  if (!(await folder.locator(".chev.open").count())) await folder.click();
  const row = page.locator('.row[data-path="notes/hubbard.md"]').first();
  await row.waitFor();
  const pane = page.locator(".dv-groupview", { has: page.locator(".cm-content", { hasText: "first line" }) }).first();
  const box = (await pane.boundingBox())!;
  const groups = await page.locator(".dv-groupview").count();
  await row.dragTo(pane, { targetPosition: { x: box.width / 2, y: box.height / 2 } });
  await expect(pane.locator(".cm-content")).toContainText("hubbard");
  expect(await page.locator(".dv-groupview").count()).toBe(groups);
  await row.dragTo(pane, { targetPosition: { x: box.width - 20, y: box.height / 2 } });
  await expect(page.locator(".dv-groupview")).toHaveCount(groups + 1);
  await page.waitForTimeout(1200); // past the autosave
  const text = (await (await request.get("/api/file?path=notes/drop-here.md", { headers: H })).json()).text as string;
  expect(text.match(/\[\[hubbard\]\]/g)?.length).toBe(1);
  await request.post(`/api/fs/trash?path=${encodeURIComponent("notes/drop-here.md")}`, { headers: H });
});
