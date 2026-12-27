import { test, expect } from "@playwright/test";
import { openFile } from "./open";
const H = { "x-atlas": "1" };

/** A Zstandard frame holding `text` as it is (one raw block): enough for any decoder. */
function zst(text: string): Buffer {
  const body = Buffer.from(text);
  const block = (body.length << 3) | 1; // the last block, raw
  return Buffer.concat([Buffer.from([0x28, 0xb5, 0x2f, 0xfd, 0x20, body.length, block & 255, (block >> 8) & 255, (block >> 16) & 255]), body]);
}

// A .zst opens as the file it holds, in that file's view, with no plugin; one that is not Zstandard says so.
test("a .zst opens as the file it holds", async ({ page, request }) => {
  await request.put("/api/raw?path=notes/sweep.tsv.zst", { headers: H, data: zst("U\tgap\n4.0\t0.31\n8.0\t2.75\n") });
  await request.put("/api/raw?path=notes/broken.txt.zst", { headers: H, data: Buffer.from("not packed") });
  await page.goto("/");
  await page.getByText("Finish the GW notes.").waitFor();
  await openFile(page, "sweep.tsv.zst");
  await expect(page.getByText("2.75").first()).toBeVisible();
  await openFile(page, "broken.txt.zst");
  await expect(page.getByText("not Zstandard data").first()).toBeVisible();
});
