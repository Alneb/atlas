import { test, expect } from "@playwright/test";

// The store says what a plugin may do before it is installed: the release index carries each one's [permissions] and
// [helper] (scripts/dev/plugin-pack.mjs), shown in Settings' own words ("May talk to … · keep secrets …").
test("a store card says what the plugin may do before it is installed", async ({ page }) => {
  await page.route("**/api/plugins/available", (route) => route.fulfill({
    json: [
      { id: "dice-may", title: "Dice", tier: "beta", url: "http://127.0.0.1:9/atlas-plugin-dice-may.tar.gz", runs_here: true, update: false,
        description: "Rolls dice.", permissions: { net: ["dice.example.org"], secrets: true, exec: [] }, has_helper: true },
      { id: "plain-may", title: "Plain", tier: "stable", url: "http://127.0.0.1:9/atlas-plugin-plain-may.tar.gz", runs_here: true, update: false,
        description: "Asks for nothing.", has_helper: false },
    ],
  }));
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Meta+,");
  await page.getByRole("navigation", { name: "Settings pages" }).getByRole("button", { name: /^Plugins( \d+)?$/ }).click();
  await expect(page.locator('[data-store-may="dice-may"]')).toHaveText("May talk to dice.example.org · keep secrets (outside the vault) · run a program of its own.");
  await expect(page.locator('[data-store-may="plain-may"]')).toHaveCount(0);
});
