import { test, expect } from "@playwright/test";

// The phone's "+" is in the top bar, beside the name of what is shown: nothing floats over the page.
test.use({ viewport: { width: 400, height: 760 }, hasTouch: true });

test("+ in the phone's top bar opens New…", async ({ page }) => {
  await page.goto("/");
  const plus = page.locator(".phone-top").getByRole("button", { name: "New…", exact: true });
  await expect(plus).toBeVisible();
  await plus.click();
  await expect(page.getByPlaceholder("New…")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByPlaceholder("New…")).toHaveCount(0);
});
