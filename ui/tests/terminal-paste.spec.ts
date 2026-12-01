import { test, expect } from "@playwright/test";

// Ctrl+Shift+V in a terminal is the engine's own paste: the key is kept from xterm but not cancelled, so WebKit pastes
// into xterm's textarea and xterm sends that paste on, once. The page never reads the clipboard for it: in the desktop
// app (WebKitGTK) the window does not give pages the clipboard, and text copied in another app silently never came.
test("Ctrl+Shift+V in a terminal is left to the engine's own paste (not cancelled, the clipboard not read by the page)", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+`");
  const xterm = page.locator(".xterm").first();
  await expect(xterm).toBeVisible();
  await xterm.click();
  await page.evaluate(() => {
    const w = window as unknown as { seen: string[]; reads: number };
    w.seen = []; w.reads = 0;
    navigator.clipboard.readText = async () => { w.reads++; return ""; };
    window.addEventListener("keydown", (e) => { if (e.code === "KeyV" && e.ctrlKey && e.shiftKey) w.seen.push(String(e.defaultPrevented)); });
  });
  await page.keyboard.press("Control+Shift+V");
  await expect.poll(() => page.evaluate(() => (window as unknown as { seen: string[] }).seen)).toEqual(["false"]);
  expect(await page.evaluate(() => (window as unknown as { reads: number }).reads)).toBe(0);
});

test("a paste into the terminal's textarea reaches the shell once", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+`");
  const xterm = page.locator(".xterm").first();
  await expect(xterm).toBeVisible();
  await xterm.click();
  await expect(xterm.locator(".xterm-rows")).toContainText(/\S/, { timeout: 15000 }); // the prompt
  await page.evaluate(() => {
    const ta = document.querySelector<HTMLTextAreaElement>(".xterm-helper-textarea")!;
    const data = new DataTransfer();
    data.setData("text/plain", "echo pasted-$((40+2))");
    ta.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await page.keyboard.press("Enter");
  await expect(xterm.locator(".xterm-rows")).toContainText("pasted-42");
  const rows = await xterm.locator(".xterm-rows").innerText();
  expect(rows.split("pasted-42").length - 1).toBe(1); // the output once (the typed line shows the $((…)) form)
});
