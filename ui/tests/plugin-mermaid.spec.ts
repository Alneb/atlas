import { test, expect, type APIRequestContext } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { openFile } from "./open";

// The Mermaid plugin (plugins/beta/mermaid): a ```mermaid fence drawn as a diagram; a mistake shows Mermaid's own
// message instead. Installed into the test vault from the repo's built files (main.js and its ui-lib/ chunks).
const H = { "x-atlas": "1" };
const SRC = fileURLToPath(new URL("../../plugins/beta/mermaid/", import.meta.url));
const put = (r: APIRequestContext, path: string, text: string) => r.put("/api/file", { headers: H, data: { path, text } });

test.beforeAll(async ({ request }) => {
  await put(request, ".atlas/plugins/mermaid/plugin.toml", readFileSync(join(SRC, "plugin.toml"), "utf8"));
  await put(request, ".atlas/plugins/mermaid/main.js", readFileSync(join(SRC, "main.js"), "utf8"));
  for (const f of readdirSync(join(SRC, "ui-lib"))) await put(request, `.atlas/plugins/mermaid/ui-lib/${f}`, readFileSync(join(SRC, "ui-lib", f), "utf8"));
  await put(request, "notes/diagram.md", "# Diagram\n\n```mermaid\ngraph TD\n  A[Start] --> B[End]\n```\n\n```mermaid\ngraph TD\n  A -->\n```\n\nafter\n");
});
test.afterAll(async ({ request }) => {
  await request.post(`/api/fs/trash?path=${encodeURIComponent(".atlas/plugins/mermaid")}`, { headers: H });
  await request.post(`/api/fs/trash?path=${encodeURIComponent("notes/diagram.md")}`, { headers: H });
});

test("a mermaid fence is drawn as a diagram, and a mistake says Mermaid's message", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "diagram.md");
  const note = page.locator(".cm-content");
  await note.locator(".cm-line", { hasText: "after" }).click(); // the caret out of the fences
  await expect(note.locator(".atlas-mermaid svg, svg[id^='atlas-mermaid-']").first()).toBeVisible({ timeout: 20_000 });
  await expect(note.getByText("Start", { exact: true })).toBeVisible(); // the label in the drawing, not the fence's code
  await expect(note.locator("pre", { hasText: /^Mermaid: / })).toBeVisible();
});
