import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { openFile } from "./open";

// Faults that used to be silent: a panel that stopped drawing, an action that did nothing.
const H = { "x-atlas": "1" };

test("a note linked twice on one line is one line of its links, and the panel draws", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await request.put("/api/file", { headers: H, data: { path: "notes/Twice target.md", text: "# Twice target\n\nText.\n" } });
  await request.put("/api/file", { headers: H, data: { path: "notes/Twice source.md", text: "See [[Twice target]] and again [[Twice target|it]].\n\nLater [[Twice target]].\n" } });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "Twice target.md");
  const links = page.locator(".backlinks");
  await expect(links).toBeVisible({ timeout: 15_000 });
  if (!(await links.locator(".list").isVisible())) await links.locator(".head").click();
  await expect(links.locator(".group .ctx")).toHaveCount(2);
  expect(errors).toEqual([]);
});

test("an action that fails with nobody to handle it is said, and why", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => !!(window as unknown as { __atlas?: unknown }).__atlas)).toBe(true);
  // a promise nobody handles, right after a key: what a plugin's forgotten `void doIt()` is
  await page.keyboard.press("Shift");
  await page.locator("body").click({ position: { x: 5, y: 5 } });
  await page.evaluate(() => { void Promise.reject(new Error("the host did not answer")); });
  const notice = page.locator(".toast", { hasText: "That did not work" });
  await expect(notice).toContainText("the host did not answer");
});

test("no part asks with the browser's own dialogs", () => {
  // the desktop window blocks them, and its `confirm()` answers a promise: `if (!confirm(…))` never stops anything
  const root = fileURLToPath(new URL("../..", import.meta.url));
  const files = execFileSync("git", ["ls-files", "ui/src", "plugins"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 25 }).split("\n")
    .filter((f) => /\.(ts|js|svelte)$/.test(f) && !/(\/view\.js|\.test\.ts|\.d\.ts)$|\/ui-lib\//.test(f) && !(f.endsWith("/main.js") && existsSync(join(root, f, "../ui/src/main.ts"))) && existsSync(join(root, f)));
  const asks = files.filter((f) => readFileSync(join(root, f), "utf8").split("\n").some((l) => /(^|[^.\w`])(confirm|alert|prompt)\((?!question: string)/.test(l) && !/^\s*(\/\/|\*)|function (confirm|alert|prompt)/.test(l)));
  expect(files.length).toBeGreaterThan(300);
  expect(asks).toEqual([]);
});
