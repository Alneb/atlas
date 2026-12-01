import { test, expect } from "@playwright/test";
import { openFile } from "./open";

// A picture's corner grip resizes it; the width is written into its link as Obsidian writes it (`![[pic|420]]`,
// `![alt|420](src)`), its other options kept. live-preview.js `addResizeGrip`.
const H = { "x-atlas": "1" };
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="400" height="200" fill="teal"/></svg>`;
const read = async (request: import("@playwright/test").APIRequestContext) =>
  ((await (await request.get("/api/file?path=notes/resize.md", { headers: H })).json()) as { text: string }).text;

test.afterAll(async ({ request }) => {
  for (const p of ["notes/resize.md", "notes/resize-pic.svg"]) await request.post(`/api/fs/trash?path=${encodeURIComponent(p)}`, { headers: H });
});

test("dragging a picture's corner writes its width into the link", async ({ page, request }) => {
  await request.put("/api/file", { headers: H, data: { path: "notes/resize-pic.svg", text: SVG } });
  await request.put("/api/file", { headers: H, data: { path: "notes/resize.md", text: "# Resize\n\n![[resize-pic.svg|center]]\n\nend\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "resize.md");
  const img = page.locator(".cm-content img.cm-embed-image").first();
  await expect(img).toBeVisible();
  await img.hover();
  const grip = page.locator(".cm-content .cm-img-resize").first();
  await expect(grip).toBeVisible();
  const g = (await grip.boundingBox())!, before = (await img.boundingBox())!.width;
  await page.mouse.move(g.x + 6, g.y + 6);
  await page.mouse.down();
  await page.mouse.move(g.x + 6 - 100, g.y + 6, { steps: 6 });
  await page.mouse.up();
  const want = Math.round(before - 100);
  await expect.poll(() => read(request)).toMatch(new RegExp(`!\\[\\[resize-pic\\.svg\\|center\\|(${want - 1}|${want}|${want + 1})\\]\\]`));
});
