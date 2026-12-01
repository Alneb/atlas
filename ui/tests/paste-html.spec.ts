import { test, expect, type Page } from "@playwright/test";
import { shownName } from "../src/lib/paths";

// A rich paste becomes Markdown (lib/html-to-md.ts, `[editor] paste_html`), as Obsidian converts one: Google Docs'
// wrapper and inline styles, Word's list paragraphs, a web page's headings, links, lists and tables. Code from an
// editor (`white-space: pre`) stays its plain text.
const H = { "x-atlas": "1" };
const read = async (page: Page, path: string) => ((await (await page.request.get(`/api/file?path=${encodeURIComponent(path)}`, { headers: H })).json()) as { text: string }).text;

async function open(page: Page, path: string) {
  await page.request.put("/api/file", { headers: H, data: { path, text: "Top.\n" } });
  await page.route("**/api/config", async (route) => {
    if (route.request().method() !== "GET") return route.continue();
    const res = await route.fetch(), body = await res.json();
    body.config.vim = false;
    await route.fulfill({ response: res, json: body });
  });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await page.keyboard.press("Control+p");
  await page.keyboard.type(path.split("/").pop()!);
  await expect(page.getByTestId("palette").getByText(shownName(path)).first()).toBeVisible();
  await page.keyboard.press("Enter");
  const ed = page.locator(".dv-active-group .cm-editor").first();
  await ed.locator(".cm-line", { hasText: "Top." }).click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  return ed;
}

/** A paste of `html` (and `text`) at the caret, as the clipboard hands it to the page. */
const paste = (page: Page, html: string, text: string) => page.locator(".dv-active-group .cm-content").first().evaluate((el, [h, t]) => {
  const dt = new DataTransfer();
  dt.setData("text/html", h);
  dt.setData("text/plain", t);
  el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
}, [html, text]);

test.afterAll(async ({ request }) => {
  for (const p of ["docs", "word", "code"]) await request.post(`/api/fs/trash?path=${encodeURIComponent(`paste/${p}.md`)}`, { headers: H });
});

test("Google Docs and a web page paste as Markdown: headings, emphasis, links, lists, tables", async ({ page }) => {
  await open(page, "paste/docs.md");
  await paste(page,
    '<meta charset="utf-8"><b style="font-weight:normal;" id="docs-internal-guid-1"><h2>Plan</h2>'
    + '<p><span style="font-weight:700">Bold</span> and <span style="font-style:italic">italic</span> with <a href="https://example.org/x">a link</a>.</p>'
    + '<ul><li><p>one</p></li><li><p>two</p><ul><li>under two</li></ul></li></ul>'
    + '<table><tr><td>A</td><td>B</td></tr><tr><td>1</td><td>2</td></tr></table></b>',
    "Plan\nBold and italic with a link.\none\ntwo\nunder two\nA B\n1 2");
  await expect.poll(() => read(page, "paste/docs.md")).toBe(
    "Top.\n## Plan\n\n**Bold** and *italic* with [a link](https://example.org/x).\n\n- one\n- two\n  - under two\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n");
});

test("Word's list paragraphs paste as a list", async ({ page }) => {
  await open(page, "paste/word.md");
  await paste(page,
    '<p class="MsoListParagraphCxSpFirst" style="mso-list:l0 level1 lfo1"><span style="mso-list:Ignore">·<span> </span></span>First</p>'
    + '<p class="MsoListParagraphCxSpLast" style="mso-list:l0 level2 lfo1"><span style="mso-list:Ignore">o<span> </span></span>Inner</p>',
    "First\nInner");
  await expect.poll(() => read(page, "paste/word.md")).toBe("Top.\n- First\n  - Inner\n");
});

test("code copied from an editor stays its plain text", async ({ page }) => {
  await open(page, "paste/code.md");
  await paste(page, '<div style="white-space: pre;"><div><span>fn main() {}</span></div></div>', "fn main() {}");
  await expect.poll(() => read(page, "paste/code.md")).toBe("Top.\nfn main() {}\n");
});
