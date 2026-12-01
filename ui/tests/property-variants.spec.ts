import { test, expect, type APIRequestContext } from "@playwright/test";

// A property's values written several ways (`Report` / `report`): the command "Properties: values written several ways"
// lists them with how many notes use each, the most used chosen; "Make them one…" lists the notes that would change
// and writes nothing; "Write them" does. The properties panel of a note holding one spelling says the others.
const H = { "x-atlas": "1" };
const DIR = "notes/pv-test";
const shown = (name: string) => name.replace(/\.md$/, "");
const put = (request: APIRequestContext, path: string, text: string) => request.put("/api/file", { headers: H, data: { path, text } });
const read = async (request: APIRequestContext, path: string) => (await (await request.get(`/api/file?path=${encodeURIComponent(path)}`, { headers: H })).json()).text as string;
const NOTES: [string, string][] = [["pvtest-alpha.md", "Report"], ["pvtest-beta.md", "Report"], ["pvtest-gamma.md", "report"]];
const RARE = `${DIR}/pvtest-gamma.md`;

test.beforeAll(async ({ request }) => {
  for (const [name, v] of NOTES) await put(request, `${DIR}/${name}`, `---\npvkind: ${v}\n---\n\nA ${v.toLowerCase()}.\n`);
});
test.afterAll(async ({ request }) => {
  await request.post(`/api/fs/trash?path=${encodeURIComponent(DIR)}`, { headers: H });
});

test("a property's spellings are listed, previewed, then made one", async ({ page, request }) => {
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(e.message));
  // the properties drawn in the note (not behind their one line), as properties.spec.ts does
  await page.route("**/api/config", async (route) => {
    if (route.request().method() !== "GET") return route.continue();
    const res = await route.fetch(), body = await res.json();
    body.config.editor.properties = "editable";
    await route.fulfill({ response: res, json: body });
  });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();

  // the note with the rarer spelling says the other in its properties
  await page.keyboard.press("Control+p");
  await page.keyboard.type("pvtest-gamma");
  await expect(page.getByTestId("palette").getByText(shown("pvtest-gamma.md")).first()).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /Also written “Report” \(2\)/ }).first()).toBeVisible({ timeout: 15_000 });

  await page.keyboard.press("F1");
  await page.keyboard.type("Properties: values written several ways");
  await page.keyboard.press("Enter");
  const view = page.getByTestId("property-variants");
  const row = view.locator("li", { hasText: "pvkind" }).first();
  await expect(row.getByRole("radio", { name: /Report/ }).first()).toHaveAttribute("aria-checked", "true"); // the most used
  await expect(row).toContainText("2");
  await row.getByRole("button", { name: "Make them one…" }).click();
  await expect(row).toContainText("1 note will say “Report”");
  await expect(row.getByRole("button", { name: RARE })).toBeVisible();
  expect(await read(request, RARE)).toContain("pvkind: report"); // a preview writes nothing
  for (const scheme of ["light", "dark"] as const) { // judged in both themes (docs/guides/UI-STYLE.md)
    await page.emulateMedia({ colorScheme: scheme });
    await page.screenshot({ path: test.info().outputPath(`property-variants-${scheme}.png`) });
  }
  await row.getByRole("button", { name: "Write them" }).click();
  await expect(view.locator("li", { hasText: "pvkind" })).toHaveCount(0);
  await expect.poll(() => read(request, RARE)).toContain("pvkind: Report");
  expect(await read(request, RARE)).toContain("A report."); // the body untouched
  expect(errs).toEqual([]);
});
