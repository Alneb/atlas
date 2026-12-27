import { test, expect } from "@playwright/test";
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// The example of docs/guides/CONNECT.md, run as it is written there: another program signs in with a key, adds a task,
// and answers a change of a note. What that page promises other apps is what this holds.
const H = { "x-atlas": "1" };
const GUIDE = fileURLToPath(new URL("../../docs/guides/CONNECT.md", import.meta.url));

test("the guide's example adds a task and answers a change", async ({ request, baseURL }) => {
  const code = /```js\n([\s\S]*?)```/.exec(readFileSync(GUIDE, "utf8"))![1];
  const file = test.info().outputPath("watch.mjs");
  writeFileSync(file, code);
  const app = spawn(process.execPath, [file, baseURL!, process.env.ATLAS_PW_KEY!]);
  let out = "";
  app.stdout.on("data", (d) => (out += d));
  app.stderr.on("data", (d) => (out += d));
  try {
    await expect.poll(() => out, { timeout: 15_000 }).toContain("watching notes/Watched.md");
    const day = /added to (.+)/.exec(out)![1];
    const text = async (path: string) => (await (await request.get(`/api/file?path=${encodeURIComponent(path)}`, { headers: H })).json()).text as string;
    expect(await text(day)).toContain("- [ ] ");
    expect(await text(day)).toContain("read the report");
    await request.put("/api/file", { headers: H, data: { path: "notes/Watched.md", text: "# Watched\nby a person\n" } });
    await expect.poll(() => text("notes/Watched.md"), { timeout: 10_000 }).toBe("# Watched\nby a person\n- seen\n");
    // its own write is not a change to answer
    await new Promise((r) => setTimeout(r, 1500));
    expect(await text("notes/Watched.md")).toBe("# Watched\nby a person\n- seen\n");
    // no key, no answer
    expect((await fetch(`${baseURL}/api/tasks`, { headers: H })).status).toBe(401);
  } finally {
    app.kill();
    await request.post("/api/fs/trash?path=notes/Watched.md", { headers: H });
  }
});
