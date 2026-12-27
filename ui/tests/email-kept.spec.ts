import { test, expect, type Page } from "@playwright/test";
import { cpSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { WS } from "../playwright.config";
import { runCommand } from "./open";

// A mail being written is never lost: the pane against answers given here in place of its engine, so the mail server
// can be there or not. The engine's own side (what is done offline is sent later) is tested in engine/src/waiting.rs.
const PLUGIN = fileURLToPath(new URL("../../plugins/stable/email", import.meta.url));
const DIR = join(WS, ".atlas/plugins/email");

test.beforeAll(() => {
  rmSync(DIR, { recursive: true, force: true });
  for (const f of ["plugin.toml", "view.js", "main.js", "ui-lib"]) cpSync(join(PLUGIN, f), join(DIR, f), { recursive: true });
});
test.afterAll(() => rmSync(DIR, { recursive: true, force: true }));

const ACCOUNT = { name: "test", user: "me@example.org", from: "Me <me@example.org>", main: true, own: ["me@example.org"], identities: [], unread: 0 };
interface Server { up: boolean; saved: { body: string }[]; sent: { body: string }[] }

async function answers(page: Page, server: Server) {
  await page.route("**/api/plugins/email/helper", async (route) => {
    if (route.request().method() !== "POST") return route.fulfill({ json: { state: "running" } });
    const { method, params } = route.request().postDataJSON() as { method: string; params: { body: string } };
    const down = () => route.fulfill({ status: 502, json: { error: "no route to the mail server" } });
    switch (method) {
      case "watch": case "accounts": return route.fulfill({ json: { accounts: [ACCOUNT], own: ACCOUNT.own } });
      case "folders": return route.fulfill({ json: { folders: [] } });
      case "list": return route.fulfill({ json: { rows: [], total: 0, unread: 0, chips: [] } });
      case "save_draft":
        if (!server.up) return down();
        server.saved.push(params);
        return route.fulfill({ json: { id: 7, message_id: "x" } });
      case "send":
        if (!server.up) return down();
        server.sent.push(params);
        return route.fulfill({ json: { refused: [], message_id: "x" } });
      default: return route.fulfill({ json: {} });
    }
  });
}
async function open(page: Page) {
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => (window as unknown as { __atlas: { commands(): { id: string }[] } }).__atlas.commands().some((c) => c.id === "plugin.email.open")), { timeout: 20_000 }).toBe(true);
  await runCommand(page, "Email: open mail", "Email: open mail");
  await expect(page.locator(".mail")).toBeVisible();
}
const composer = (page: Page) => page.getByRole("form", { name: "New message" });
const kept = (page: Page) => page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("atlas-email-writing-")).length);

async function write(page: Page, words: string) {
  await page.getByRole("button", { name: /New message/ }).first().click();
  await composer(page).getByLabel("Subject").fill("The report");
  await composer(page).getByLabel("The message").click();
  await page.keyboard.type(words);
}

test("closed with no network the mail comes back, survives a restart, and is let go once saved", async ({ page }) => {
  const server: Server = { up: false, saved: [], sent: [] };
  await answers(page, server);
  await open(page);
  await write(page, "Half a mail");
  await page.keyboard.press("Escape");
  // the server did not take it: the window is back, with the words and the reason
  await expect(composer(page)).toBeVisible();
  await expect(composer(page).getByRole("alert")).toContainText("kept on this device");
  await expect(composer(page).getByLabel("The message")).toContainText("Half a mail");

  await page.reload();
  await page.locator(".mail").waitFor({ timeout: 5_000 }).catch(() => runCommand(page, "Email: open mail", "Email: open mail"));
  await expect(composer(page)).toBeVisible({ timeout: 20_000 });
  await expect(composer(page).getByLabel("The message")).toContainText("Half a mail");
  await expect(composer(page)).toHaveCount(1);
  await page.screenshot({ path: "test-results/email-kept.png" });

  server.up = true;
  await composer(page).getByLabel("The message").click();
  await page.keyboard.press("Escape");
  await expect(composer(page)).toHaveCount(0);
  await expect.poll(() => server.saved.at(-1)?.body).toContain("Half a mail");
  await expect.poll(() => kept(page)).toBe(0);
});

test("a mail that could not be sent is open again; sent, nothing of it stays", async ({ page }) => {
  const server: Server = { up: false, saved: [], sent: [] };
  await answers(page, server);
  await open(page);
  await write(page, "To be sent");
  await composer(page).getByRole("textbox", { name: "To", exact: true }).fill("bob@example.org");
  await page.keyboard.press("Control+Enter");
  await expect(composer(page)).toHaveCount(0);
  // after the seconds Undo has
  await expect(composer(page).getByRole("alert")).toContainText("Not sent", { timeout: 20_000 });
  await expect(composer(page).getByLabel("The message")).toContainText("To be sent");
  expect(await kept(page)).toBe(1);

  server.up = true;
  await composer(page).getByLabel("The message").click();
  await page.keyboard.press("Control+Enter");
  await expect.poll(() => server.sent.length, { timeout: 20_000 }).toBe(1);
  await expect.poll(() => kept(page)).toBe(0);
});
