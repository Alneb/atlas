import { test, expect, type Page } from "@playwright/test";

// The graph zooms under the pointer in proportion to the wheel's distance: a notch of the mouse, or a touchpad's
// pinch (Ctrl+wheel, many small steps) — the graph's own camera, never the pane's text size. The canvas says its scale
// as drawn (`data-zoom`). Once zoomed, the camera is the reader's: the layout settling does not fit it again.
const zoom = async (page: Page) => Number(await page.getByTestId("graph-canvas").getAttribute("data-zoom"));
/** The zoom once the frames are drawn: two equal reads in a row. */
async function settled(page: Page): Promise<number> {
  let a = await zoom(page);
  for (let i = 0; i < 40; i++) {
    await page.waitForTimeout(100);
    const b = await zoom(page);
    if (b === a) return b;
    a = b;
  }
  return a;
}

test("the graph zooms with the wheel and with Ctrl+wheel, by the distance, and keeps that zoom", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Meta+Shift+G");
  const pane = page.locator(".graph-pane");
  await expect(pane.locator(".meta")).toHaveText(/[1-9]\d* notes/);
  const canvas = page.getByTestId("graph-canvas");
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const headerFont = await pane.locator("header").evaluate((e) => getComputedStyle(e).fontSize);

  await page.mouse.wheel(0, -100); // the camera is the reader's from here
  const start = await settled(page);
  for (let i = 0; i < 3; i++) await page.mouse.wheel(0, -200);
  const zoomedIn = await settled(page);
  expect(zoomedIn / start).toBeCloseTo(Math.exp(3 * 200 * 0.0015), 1);
  await page.waitForTimeout(1500); // the layout goes on settling: the zoom stays
  expect(await zoom(page)).toBeCloseTo(zoomedIn, 3);

  // a pinch: Ctrl and many small steps, a gentle zoom (not 12 % a step) and no change of the pane's text size
  await page.keyboard.down("Control");
  for (let i = 0; i < 10; i++) await page.mouse.wheel(0, 4);
  await page.keyboard.up("Control");
  const pinched = await settled(page);
  expect(pinched / zoomedIn).toBeCloseTo(Math.exp(-40 * 0.0015), 2);
  expect(await pane.locator("header").evaluate((e) => getComputedStyle(e).fontSize)).toBe(headerFont);
});
