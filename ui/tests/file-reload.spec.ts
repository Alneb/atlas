import { test, expect } from "@playwright/test";
import { openFile } from "./open";
import { png } from "./fixtures/png";
import { textPdf } from "./fixtures/pdf";

// Files changed on disk by something else (a plot rewritten by a script, a PDF by LaTeX, a sync) are drawn again where
// they are shown: lib/raw.ts gives every <img> of the file its new picture, the PDF pane opens the new file at the
// same place.
const H = { "x-atlas": "1" };
const DIR = "reload-test";

test.afterAll(async ({ request }) => {
  await request.post(`/api/fs/trash?path=${DIR}`, { headers: H }).catch(() => {});
});

const put = (request: import("@playwright/test").APIRequestContext, path: string, data: Buffer) =>
  request.put(`/api/raw?path=${encodeURIComponent(path)}`, { headers: H, data }).then((r) => expect(r.ok()).toBe(true));

test("a picture rewritten on disk is drawn again in its tab and in a note that embeds it", async ({ page, request }) => {
  await put(request, `${DIR}/plot.png`, png(200, 100, 0x20));
  await request.put("/api/file", { headers: H, data: { path: `${DIR}/uses-plot.md`, text: "# Uses plot\n\n![[plot.png]]\n" } });
  await page.goto("/");
  await openFile(page, "plot.png");
  const tabImg = page.locator(".image-pane img");
  await expect.poll(() => tabImg.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBe(200);
  await openFile(page, "uses-plot");
  const embed = page.locator('.dv-active-group .cm-editor img[src^="blob:"]').first();
  await expect.poll(() => embed.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBe(200);
  const before = await embed.getAttribute("src");

  await put(request, `${DIR}/plot.png`, png(300, 120, 0xe0));
  await expect.poll(() => embed.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), { timeout: 10_000 }).toBe(300);
  expect(await embed.getAttribute("src")).not.toBe(before);
  // the Image tab, in the background meanwhile (out of the page), has the new picture when it comes back
  await page.getByText("plot.png", { exact: true }).first().click();
  await expect.poll(() => tabImg.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), { timeout: 10_000 }).toBe(300);
});

test("a PDF rewritten on disk opens again at the same page, with its new text", async ({ page, request }) => {
  const pdf = (word: string) => Buffer.from(textPdf([1, 2, 3].map((n) => ({ lines: [`Page ${n} says ${word}`] }))), "latin1");
  await put(request, `${DIR}/paper.pdf`, pdf("before"));
  await page.goto("/");
  await page.request.post("/api/cmd/open", { headers: H, data: { args: { path: `${DIR}/paper.pdf` } } });
  const pane = page.locator(".pdf-pane").last();
  await expect(pane.locator(".pager .faint")).toHaveText("/ 3", { timeout: 20_000 });
  const box = pane.locator(".page-in");
  await box.fill("3");
  await box.press("Enter");
  await expect(box).toHaveValue("3");
  await expect(pane.locator('.page[data-page-number="3"] .textLayer')).toContainText("before", { timeout: 20_000 });

  await put(request, `${DIR}/paper.pdf`, pdf("after"));
  await expect(pane.locator('.page[data-page-number="3"] .textLayer')).toContainText("after", { timeout: 20_000 });
  await expect(box).toHaveValue("3");
});
