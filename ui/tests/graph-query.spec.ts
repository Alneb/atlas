import { test, expect } from "@playwright/test";
import { compile, propertiesIn } from "../src/lib/graph/query";
import { clean, hexOf, rgbOf } from "../src/lib/graph/settings";

// The graph's search and colour groups in Obsidian's search language (lib/graph/query.ts), and graph.json read as
// Obsidian writes it (lib/graph/settings.ts) — the groups an Obsidian vault really has.
const subj = (path: string, tags: string[] = [], props: Record<string, string[]> = {}) => ({ path, name: path.split("/").pop()!, tags, props });

test("colour-group queries as Obsidian writes them: tag, property, path, file, OR, -", () => {
  expect(compile("tag:#Index  ")(subj("a.md", ["index/sub"]))).toBe(true);
  expect(compile("tag:#Index")(subj("a.md", ["indexes"]))).toBe(false);
  expect(compile('["type":"Journal"]')(subj("j.md", [], { type: ["Journal"] }))).toBe(true);
  expect(compile('["topics":"[[Physics]]"]')(subj("t.md", [], { topics: ["[[Physics]]", "[[Music]]"] }))).toBe(true);
  expect(compile('["topics":"[[Physics]]"]')(subj("t.md", [], { topics: ["[[Music]]"] }))).toBe(false);
  expect(compile("path:.base")(subj("x/y.base"))).toBe(true);
  expect(compile("path:notes -tag:#draft")(subj("notes/a.md", ["draft"]))).toBe(false);
  expect(compile("path:notes OR path:refs")(subj("refs/b.md"))).toBe(true);
  expect(compile('file:"my note"')(subj("x/My Note.md"))).toBe(true);
  expect(compile("")(subj("anything.md"))).toBe(true);
  expect(propertiesIn('["type":"Journal"] OR ["Topics"]').sort()).toEqual(["topics", "type"]);
});

test("graph.json: unknown keys dropped, numbers kept in Obsidian's ranges, colours round-trip", () => {
  const s = clean({ repelStrength: 99, linkDistance: 30, showOrphans: false, colorGroups: [{ query: "tag:#x", color: { a: 1, rgb: 11657298 } }, { query: 3 }], junk: 1 });
  expect(s.repelStrength).toBe(20);
  expect(s.linkDistance).toBe(30);
  expect(s.showOrphans).toBe(false);
  expect(s.colorGroups).toHaveLength(1);
  expect(hexOf(s.colorGroups[0].color.rgb)).toBe("#b1e052");
  expect(rgbOf("#b1e052")).toBe(11657298);
  expect("junk" in s).toBe(false);
});
