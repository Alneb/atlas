import { test, expect } from "@playwright/test";
import { cpSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { WS } from "../playwright.config";
import { runCommand } from "./open";

// An event that could not be saved is not lost with its form: the notice's Try again saves what was typed. The pane
// against answers given here in place of its engine, so the server can refuse once.
const PLUGIN = fileURLToPath(new URL("../../plugins/stable/dav", import.meta.url));
const DIR = join(WS, ".atlas/plugins/dav");

test.beforeAll(() => {
  rmSync(DIR, { recursive: true, force: true });
  for (const f of ["plugin.toml", "view.js", "main.js", "ui-lib"]) cpSync(join(PLUGIN, f), join(DIR, f), { recursive: true });
});
test.afterAll(() => rmSync(DIR, { recursive: true, force: true }));

test("an event that could not be saved is saved with Try again, as it was typed", async ({ page }) => {
  const asked: { summary: string; description: string }[] = [];
  await page.route("**/api/plugins/dav/helper", async (route) => {
    if (route.request().method() !== "POST") return route.fulfill({ json: { state: "running" } });
    const { method, params } = route.request().postDataJSON() as { method: string; params: { summary: string; description: string } };
    if (method === "watch") return route.fulfill({ json: { sources: [{ id: "work/home", kind: "caldav", account: "work", url: "", name: "Work", color: "#3a7bd5", writable: true, synced: Date.now(), visible: true }], write: "work/home", accounts: [{ name: "work", user: "me@example.org" }], configured: true } });
    if (method === "range") return route.fulfill({ json: { events: [] } });
    if (method === "create") {
      asked.push(params);
      return asked.length === 1 ? route.fulfill({ status: 502, json: { error: "no route to the calendar server" } }) : route.fulfill({ json: { undo: 1 } });
    }
    return route.fulfill({ json: { changed: false, errors: [], notes: [], events: [] } });
  });
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => (window as unknown as { __atlas: { commands(): { id: string }[] } }).__atlas.commands().some((c) => c.id === "plugin.dav.new")), { timeout: 20_000 }).toBe(true);
  await runCommand(page, "Calendar: new event", "Calendar: new event");
  const form = page.getByRole("form", { name: "New event" });
  await form.getByLabel("Title").fill("Thesis committee");
  await form.getByLabel("Description").fill("Bring the figures");
  await page.keyboard.press("Control+Enter");
  await expect(form).toHaveCount(0);
  const notice = page.locator(".toast", { hasText: "“Thesis committee” was not added" });
  await expect(notice).toBeVisible();
  await notice.getByRole("button", { name: "Try again" }).click();
  await expect.poll(() => asked.length).toBe(2);
  expect(asked[1]).toMatchObject({ summary: "Thesis committee", description: "Bring the figures" });
  await expect(page.locator(".toast", { hasText: "Added “Thesis committee”" })).toBeVisible();
});
