import { test, expect } from "@playwright/test";
import { screenFaults } from "./screen-faults";

// Every main screen at every width, light and dark: nothing outside the window, under something else or cut with no sign
// of it (screen-faults.ts), and a picture of each kept with the run to be looked at.
const SCREENS = ["ui.today", "ui.library", "ui.settings", "ui.graph", "ui.commands", "ui.explorer", "ui.git", "ui.inbox", "ui.captures", "ui.deadlines", "ui.trash"];
const SIZES = [[1500, 900], [1000, 760], [400, 760]] as const;

type Atlas = { run(id: string): void };
const run = (page: import("@playwright/test").Page, id: string) => page.evaluate((i) => (window as unknown as { __atlas: Atlas }).__atlas.run(i), id);

for (const [width, height] of SIZES) for (const theme of ["light", "dark"] as const) {
  test(`every screen at ${width} px, ${theme}`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.getByText("Finish the GW notes.").waitFor();
    await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
    for (const id of SCREENS) {
      await run(page, id);
      await page.waitForTimeout(500); // a pane's own code is fetched when first opened
      await expect.poll(() => page.evaluate(screenFaults), { message: id }).toEqual([]);
      await page.screenshot({ path: test.info().outputPath(`${id.slice(3)}-${width}-${theme}.png`) });
      await page.keyboard.press("Escape");
    }
  });
}

test("an open screen at rest does not lay the page out again and again", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Performance.enable");
  const layouts = async () => (await cdp.send("Performance.getMetrics")).metrics.find((m) => m.name === "LayoutCount")!.value;
  for (const id of ["ui.today", "ui.library", "ui.settings", "ui.explorer", "ui.git"]) {
    await run(page, id);
    await page.waitForTimeout(1500);
    const before = await layouts();
    await page.waitForTimeout(1000);
    expect((await layouts()) - before, id).toBeLessThan(60);
  }
});
