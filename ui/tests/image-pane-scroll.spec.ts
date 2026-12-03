import { test, expect } from "@playwright/test";
import { openFile } from "./open";
import { png } from "./fixtures/png";

// The image pane (panes/Image.svelte) with a big picture: a long screenshot opens at its width from its top, the wheel
// scrolls down it, and no pan takes it out of the frame — the wheel used to push a picture off into the empty
// checkerboard, and a tall one opened shrunk to a sliver.
const H = { "x-atlas": "1" };

test("a long picture opens at its width from the top; the wheel scrolls it and stops at its end", async ({ page, request }) => {
  expect((await request.put("/api/raw?path=pictures/long-shot.png", { headers: H, data: png(400, 6000) })).ok()).toBe(true);
  await page.goto("/");
  await openFile(page, "long-shot.png");
  const frame = page.locator(".image-pane");
  const img = frame.locator("img");
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBe(400);
  const box = async () => {
    const [f, i] = [await frame.boundingBox(), await img.boundingBox()];
    return { top: i!.y - f!.y, bottom: i!.y + i!.height - (f!.y + f!.height), width: i!.width, frame: f!.width };
  };
  // its width (at most 100 %), its top at the frame's top: readable, not a sliver
  const first = await box();
  expect(first.width).toBeGreaterThan(Math.min(400, first.frame - 48) - 2);
  expect(first.top).toBeGreaterThanOrEqual(0);
  expect(first.top).toBeLessThan(40);
  // the wheel scrolls down it
  await frame.hover();
  await page.mouse.wheel(0, 600);
  await expect.poll(async () => (await box()).top).toBeLessThan(first.top - 300);
  // far past its end: its bottom stops at the frame's bottom, never above it
  for (let i = 0; i < 20; i++) await page.mouse.wheel(0, 2000);
  await expect.poll(async () => (await box()).bottom).toBeGreaterThan(-40);
  expect((await box()).bottom).toBeLessThanOrEqual(1);
  // and back up past its start: its top stops at the frame's top
  for (let i = 0; i < 20; i++) await page.mouse.wheel(0, -2000);
  await expect.poll(async () => (await box()).top).toBeGreaterThanOrEqual(0);
  expect((await box()).top).toBeLessThan(40);
  await request.post(`/api/fs/trash?path=${encodeURIComponent("pictures/long-shot.png")}`, { headers: H });
});

test("a sideways swipe on a picture with nothing to pan goes back; zoomed in, the same swipe pans it", async ({ page, request }) => {
  expect((await request.put("/api/raw?path=pictures/swipe-shot.png", { headers: H, data: png(300, 200) })).ok()).toBe(true);
  expect((await request.put("/api/file", { headers: H, data: { path: "notes/swipe-before.md", text: "# before\n" } })).ok()).toBe(true);
  await page.goto("/");
  await openFile(page, "swipe-before.md");
  await openFile(page, "swipe-shot.png");
  const frame = page.locator(".image-pane");
  const img = frame.locator("img");
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBe(300);
  const swipe = (dx: number) => frame.evaluate((el, d) => {
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 8; i++) el.dispatchEvent(new WheelEvent("wheel", { deltaX: d / 8, deltaY: 0, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true, cancelable: true }));
  }, dx);
  // zoomed in (a double-click: 100 % of a small picture is its fit; Ctrl+wheel past it): a swipe moves the picture
  await frame.hover();
  await page.keyboard.down("Control");
  for (let i = 0; i < 12; i++) await page.mouse.wheel(0, -100);
  await page.keyboard.up("Control");
  const x0 = (await img.boundingBox())!.x;
  await page.waitForTimeout(250); // a new gesture
  await swipe(-300);
  await expect.poll(async () => (await img.boundingBox())!.x).toBeGreaterThan(x0 + 20);
  await expect(page.locator(".dv-tab.dv-active-tab")).toContainText("swipe-shot");
  // back at fit: nothing to pan, the swipe is the app's Back
  await frame.dblclick();
  await page.waitForTimeout(250);
  await swipe(-300);
  await expect(page.locator(".dv-tab.dv-active-tab")).toContainText("swipe-before");
  for (const p of ["pictures/swipe-shot.png", "notes/swipe-before.md"]) await request.post(`/api/fs/trash?path=${encodeURIComponent(p)}`, { headers: H });
});
