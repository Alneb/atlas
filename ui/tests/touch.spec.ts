import { test, expect } from "@playwright/test";
import { openFile } from "./open";

// Touch screens everywhere: a long press is a right click (lib/touch.ts) — a tab's menu
// opens under the finger — and the targets grow to a finger's size on a touch screen (styles/touch.css).
test.use({ hasTouch: true });

test("a long press on a tab opens its menu, as a right click does", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "journal.md");
  const row = page.getByTestId("sidebar").locator(".tab", { hasText: "journal" });
  await expect(row).toBeVisible();
  const b = (await row.boundingBox())!;
  const at = { x: b.x + 30, y: b.y + b.height / 2 };
  await row.dispatchEvent("pointerdown", { pointerType: "touch", isPrimary: true, clientX: at.x, clientY: at.y, button: 0 });
  await page.waitForTimeout(700);
  await expect(page.getByRole("menuitem", { name: /^Pin/ })).toBeVisible();
  await row.dispatchEvent("pointerup", { pointerType: "touch", isPrimary: true, clientX: at.x, clientY: at.y });
});

test("in tablet mode a note opens to be read: its text is not focused, so no on-screen keyboard comes up", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  // KDE's tablet mode, as atlas-app tablet.rs reports it
  await page.evaluate(() => { document.documentElement.setAttribute("data-tablet", ""); dispatchEvent(new Event("atlas-tablet")); });
  await expect(page.locator("html")).toHaveAttribute("data-touch", "");
  await openFile(page, "journal.md");
  const ed = page.locator(".dv-active-group .cm-editor").first();
  await ed.waitFor();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => !!document.activeElement?.closest(".cm-content"))).toBe(false);
  // a tap in the text is what brings the keyboard
  await ed.locator(".cm-content").tap();
  await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest(".cm-content"))).toBe(true);
});

test("in tablet mode, said once the page has loaded as the app says it, Home's capture box does not take the cursor", async ({ page }) => {
  await page.addInitScript(() => addEventListener("load", () => { document.documentElement.setAttribute("data-tablet", ""); dispatchEvent(new Event("atlas-tablet")); }));
  await page.goto("/");
  await page.getByTestId("capture").waitFor();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.activeElement?.getAttribute("data-testid"))).not.toBe("capture");
});

test("a finger landing beside a focused text field takes the cursor out at touch-down, not at the click", async ({ page }) => {
  await page.goto("/");
  const box = page.getByTestId("capture");
  await box.waitFor();
  const focused = () => page.evaluate(() => document.activeElement?.getAttribute("data-testid") === "capture");
  const press = (sel: string) => page.locator(sel).first().dispatchEvent("pointerdown", { pointerType: "touch", isPrimary: true, button: 0 });
  // in the field itself, or on a control (its own click decides): the field keeps the cursor
  await box.focus();
  await box.dispatchEvent("pointerdown", { pointerType: "touch", isPrimary: true, button: 0 });
  expect(await focused()).toBe(true);
  await press(".atlas-pane-page button");
  expect(await focused()).toBe(true);
  // on plain text: let go at once (WebKitGTK would otherwise ask for the on-screen keyboard at the finger's lift)
  await press(".atlas-pane-page h2, .atlas-pane-page h1, .atlas-pane-page p");
  expect(await focused()).toBe(false);
});
