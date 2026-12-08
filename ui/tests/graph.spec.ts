import { test, expect } from "@playwright/test";
import { openFile } from "./open";

test("graph of notes: counts, local neighbourhood of the active note, hover shows the note", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "hubbard.md");
  await expect(page.locator(".cm-content")).toContainText("Energy");
  await page.keyboard.press("Meta+Shift+G");
  const pane = page.locator(".graph-pane");
  await expect(pane.locator(".meta")).toHaveText(/[1-9]\d* notes · [1-9]\d* links/); // loaded, not the initial 0
  const links = Number((await pane.locator(".meta").textContent())!.match(/(\d+) links/)![1]);
  expect(links).toBeGreaterThanOrEqual(4); // related→hubbard, journal→hubbard, l1/l2→Topic
  // Orphans off: only notes with a link, the links all kept
  const all = Number((await pane.locator(".meta").textContent())!.match(/(\d+) notes/)![1]);
  await pane.getByLabel("Orphans").uncheck();
  await expect(pane.locator(".meta")).toHaveText(new RegExp(` notes · ${links} links`));
  expect(Number((await pane.locator(".meta").textContent())!.match(/(\d+) notes/)![1])).toBeLessThan(all);
  await pane.getByLabel("Orphans").check();
  // the folder picker: only notes/ (journal.md, at the root, goes), then all again
  const notesOnly = (t: string) => Number(t.match(/(\d+) notes/)![1]);
  await pane.getByTestId("graph-folder-filter").selectOption("notes");
  await expect.poll(async () => notesOnly((await pane.locator(".meta").textContent())!)).toBeLessThan(all);
  expect(notesOnly((await pane.locator(".meta").textContent())!)).toBeGreaterThan(0);
  await pane.getByTestId("graph-folder-filter").selectOption("");
  await expect.poll(async () => notesOnly((await pane.locator(".meta").textContent())!)).toBeGreaterThanOrEqual(all);
  // Local: hubbard.md and the two notes that link to it
  await pane.getByLabel("Local (active note)").check();
  await expect(pane.locator(".meta")).toHaveText("3 notes · 2 links");
  // hover a note: the canvas's pixels say where they are (a note is an opaque disc; links are drawn at 55 %, names are
  // thin). A blind sweep of the pane took thousands of mouse moves, past the test's 30 s.
  await page.waitForTimeout(1500); // the layout settles
  const box = (await page.getByTestId("graph-canvas").boundingBox())!;
  const dots = await page.getByTestId("graph-canvas").evaluate((el) => {
    const cv = el as HTMLCanvasElement, c = cv.getContext("2d")!, { width: w, height: h } = cv;
    const px = c.getImageData(0, 0, w, h).data, s = cv.width / cv.getBoundingClientRect().width, r = Math.max(1, Math.round(s * 1.5));
    const solid = (x: number, y: number) => px[(y * w + x) * 4 + 3] > 240;
    const out: [number, number][] = [];
    for (let y = r; y < h - r && out.length < 40; y += 2)
      for (let x = r; x < w - r && out.length < 40; x += 2) {
        let all = true;
        for (let dy = -r; dy <= r && all; dy++) for (let dx = -r; dx <= r && all; dx++) all = solid(x + dx, y + dy);
        if (all && !out.some(([a, b]) => Math.abs(a - x / s) < 12 && Math.abs(b - y / s) < 12)) out.push([x / s, y / s]);
      }
    return out;
  });
  expect(dots.length).toBeGreaterThan(0);
  let found = false;
  for (const [x, y] of dots) {
    await page.mouse.move(box.x + x, box.y + y);
    if ((found = await pane.locator(".tip").isVisible())) break;
  }
  expect(found).toBe(true);
  await expect(pane.locator(".tip")).toContainText("click to open");
});
