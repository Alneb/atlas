// Which project each note, run and paper belongs to: plain data in, plain data out (projects.svelte.ts asks and shows).
import type { ViewRow } from "./gen/ViewRow";
import { basename } from "./paths";

export interface Item { path: string; title: string; date: string; status?: string; /** the study a run is part of */ study?: string }
export const GROUPS = ["notes", "runs", "papers"] as const;
export type Group = (typeof GROUPS)[number];
/** A set of runs that ask one question (`type: Study`), or just the name its runs' `study:` gives. */
export interface Study { title: string; /** its own note, when it has one */ path?: string; runs: number; ongoing: number; newest: string }
export interface Project extends Record<Group, Item[]> {
  key: string; title: string; /** its own note, when it has one */ note?: string; /** its folder under projects/ */ code?: string; studies: Study[]; newest: string }

const keyOf = (name: string) => name.toLowerCase().normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "");
const nameOf = (v: string) => basename(v.replace(/^\[\[|\]\]$/g, "").split("|")[0].trim()).replace(/\.md$/i, "");
/** The names a `project:` value holds, a link's name or its path: one (a known project's name may have a comma) or several. */
const namesIn = (v: string, known: ReadonlyMap<string, Project>): string[] =>
  known.has(keyOf(nameOf(v))) ? [nameOf(v)] : v.split(/,\s+/).map(nameOf).filter(Boolean);
export const isOngoing = (i: Item) => i.status === "ongoing" || i.status === "running" || i.status === "queued";

/** The projects of these rows, the one worked on last first; `files` (the vault's) give each its code folder. */
export function groupProjects(rows: readonly ViewRow[], files: Iterable<string>): Project[] {
  const found = new Map<string, Project>();
  const get = (name: string): Project => {
    const key = keyOf(name);
    let p = found.get(key);
    if (!p) found.set(key, (p = { key, title: name, notes: [], runs: [], papers: [], studies: [], newest: "" }));
    return p;
  };
  // `study:` is a link: its note is the file of that name, whatever its own properties say
  const typeOf = (r: (typeof rows)[number]) => (r.props.type ?? "").toLowerCase();
  const notes = new Map<string, string>();
  const folders = new Set<string>();
  for (const f of files) {
    const m = /^projects\/([^/]+)\//.exec(f);
    if (m) folders.add(m[1]);
    if (f.endsWith(".md")) { const k = nameOf(f), was = notes.get(k); if (!was || f.length < was.length) notes.set(k, f); }
  }
  const study = (p: Project, title: string): Study => {
    let s = p.studies.find((x) => keyOf(x.title) === keyOf(title));
    if (!s) p.studies.push((s = { title, path: notes.get(title), runs: 0, ongoing: 0, newest: "" }));
    return s;
  };
  for (const r of rows) if (r.path && typeOf(r) === "project") get(r.title).note = r.path;
  for (const r of rows) {
    if (!r.path) continue;
    const type = typeOf(r);
    const item: Item = { path: r.path, title: r.title, date: r.props.started || r.props.date || "", status: r.props.status, study: r.props.study ? nameOf(r.props.study) : undefined };
    for (const name of namesIn(r.props.project ?? "", found)) {
      const p = get(name);
      if (p.note === r.path) continue;
      if (item.date > p.newest) p.newest = item.date;
      if (type === "study") continue; // shown by its runs, not among the notes
      if (type === "run" && item.study) {
        const s = study(p, item.study);
        s.runs++;
        if (isOngoing(item)) s.ongoing++;
        if (item.date > s.newest) s.newest = item.date;
      }
      p[type === "run" ? "runs" : type === "literature" || r.path.startsWith("refs/") ? "papers" : "notes"].push(item);
    }
  }
  for (const f of folders) { const p = found.get(keyOf(f)); if (p) p.code = `projects/${f}`; }
  for (const p of found.values()) for (const g of GROUPS) p[g].sort((a, b) => Number(isOngoing(b)) - Number(isOngoing(a)) || b.date.localeCompare(a.date));
  for (const p of found.values()) p.studies = p.studies.filter((s) => s.runs).sort((a, b) => b.ongoing - a.ongoing || b.newest.localeCompare(a.newest));
  return [...found.values()].sort((a, b) => b.newest.localeCompare(a.newest) || a.title.localeCompare(b.title));
}
