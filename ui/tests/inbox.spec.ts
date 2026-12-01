import { test, expect } from "@playwright/test";

// The notification inbox (lib/inbox.svelte.ts): the footer's bell opens it, empty in a fresh workspace with no
// conflicts or captures waiting; Escape closes it.
test("the footer's bell opens the inbox; Escape closes it", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  const bell = page.getByRole("button", { name: /^Notifications/ });
  await bell.click();
  const inbox = page.getByTestId("inbox");
  await expect(inbox).toContainText("Nothing yet");
  await page.keyboard.press("Escape");
  await expect(inbox).toHaveCount(0);
});
