import assert from "node:assert/strict";
import { test } from "node:test";
import { groupProjects } from "../src/lib/projects-group.ts";

const row = (path: string, props: Record<string, string>) =>
  ({ path, line: null, title: path.split("/").pop()!.replace(/\.md$/, ""), date: null, done: null, props });

test("a project is a note of that type or just a name others point at", () => {
  const list = groupProjects([
    row("notes/Heat maps.md", { type: "Project", date: "2026-01-01" }),
    row("notes/idea.md", { type: "Concept", project: "notes/Heat maps.md", date: "2026-02-01" }),
    row("runs/a/a.md", { type: "Run", project: "[[Cold maps]]", started: "2026-03-01 10:00", status: "finished" }),
    row("runs/b/b.md", { type: "Run", project: "Cold maps", started: "2026-02-01 10:00", status: "ongoing" }),
    row("refs/papers/k/k.md", { type: "Literature", project: "Cold maps" }),
  ], ["projects/heat-maps/run.py", "projects/other/x.py"]);
  assert.deepEqual(list.map((p) => p.title), ["Cold maps", "Heat maps"], "the last worked on first");
  const [cold, heat] = list;
  assert.equal(cold.note, undefined);
  assert.deepEqual(cold.runs.map((r) => r.title), ["b", "a"], "what is going on comes first, then the newest");
  assert.equal(cold.papers.length, 1);
  assert.equal(heat.note, "notes/Heat maps.md");
  assert.equal(heat.code, "projects/heat-maps", "the folder of the same name, however written");
  assert.equal(heat.notes.length, 1);
});

test("several projects in one note; a project whose name has a comma stays one", () => {
  const list = groupProjects([
    row("notes/Maps, hot.md", { type: "Project" }),
    row("notes/x.md", { project: "[[Maps, hot]]" }),
    row("notes/y.md", { project: "A one, B two" }),
  ], []);
  assert.deepEqual(list.map((p) => p.title).sort(), ["A one", "B two", "Maps, hot"]);
});

test("runs are counted by their study, which is not one of the project's notes", () => {
  const [p] = groupProjects([
    row("runs/s1/s1.md", { type: "Study" }),
    row("runs/s1/a/a.md", { type: "Run", project: "P", study: "s1", started: "2026-01-02" }),
    row("runs/s1/b/b.md", { type: "Run", project: "P", study: "[[s1]]", started: "2026-01-03", status: "ongoing" }),
    row("runs/s2/c/c.md", { type: "Run", project: "P", study: "s2", started: "2026-05-01" }),
    row("runs/empty/empty.md", { type: "Study", project: "P" }),
  ], ["runs/s1/s1.md", "archive/old/s1.md"]);
  assert.deepEqual(p.studies.map((s) => [s.title, s.runs, s.ongoing, s.path]), [["s1", 2, 1, "runs/s1/s1.md"], ["s2", 1, 0, undefined]]);
  assert.equal(p.notes.length, 0);
});
