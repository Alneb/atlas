// The menu of a file or folder of the vault, the same rows in the same order wherever it is listed (the tree at the
// side, the explorer, a phone's Files), and what those rows do. A list only says how it renames and what it can do more.
import { api } from "./api";
import { fileItems } from "./app-menu";
import { confirmDialog, inputDialog } from "./confirm";
import { movedTabs } from "./gone-files";
import { addLibrary, openLibraries } from "./libraries.svelte";
import type { MenuItem } from "./menu";
import { openPath } from "./nav";
import { createNote } from "./notes-system";
import { pick } from "./palette.svelte";
import { basename, dirOf } from "./paths";
import { pluginMenu } from "./plugin-menus";
import { revealItems } from "./reveal-items";
import { toast } from "./state.svelte";
import { errText } from "./text";
import { vaultFiles } from "./vault";

const inside = (dir: string, name: string) => (dir ? `${dir}/${name}` : name);
const called = (dir: string) => (dir ? `${dir}/` : "the vault's top folder");
const failed = (what: string) => (e: unknown) => { toast(what, e instanceof Error && /409/.test(e.message) ? "Something with that name already exists." : errText(e), "error"); };

/** Something new in `dir`, named by the user: a note, made as every new note is (its template, the vault's rules), or
 *  an empty file when the name says another kind (`plot.py`). At the top (`dir` empty) a note goes where the vault keeps
 *  its notes, never loose beside the folders. */
export async function newFileIn(dir: string): Promise<void> {
  const name = await inputDialog(dir ? `New note in ${dir}/` : "New note", "", "With an ending (plot.py), a file of that kind", "Create");
  if (!name) return;
  if (!/\.[a-z][a-z0-9]{0,9}$/i.test(name) || /\.md$/i.test(name)) return createNote(name.replace(/\.md$/i, ""), undefined, dir);
  const path = inside(dir, name);
  try {
    if (!(await api.createFile(path, "")).written) { toast("Could not create the file", "Something with that name already exists.", "error"); return; }
    openPath(path);
  } catch (e) { failed("Could not create the file")(e); }
}
export async function newFolderIn(dir: string): Promise<void> {
  const name = await inputDialog(`New folder in ${called(dir)}`, "", "", "Create");
  if (name) await api.mkdir(inside(dir, name)).catch(failed("Could not create the folder"));
}

/** Moves or renames; the tabs that showed it follow to the new place (the old ones close: gone-files.ts). */
export async function movePath(from: string, to: string): Promise<void> {
  const follow = movedTabs(from, to);
  await api.move(from, to);
  for (const p of follow) openPath(p);
}
/** Moves these into a folder of the vault chosen by name; `done` gets where the only one went, or nothing. */
export function moveInto(paths: readonly string[], done?: (to?: string) => void): void {
  const dirs = new Set<string>([""]);
  for (const f of vaultFiles()) for (let i = f.indexOf("/"); i > 0; i = f.indexOf("/", i + 1)) dirs.add(f.slice(0, i));
  // not where they all are already, nor a folder into itself
  const options = [...dirs].filter((d) => !paths.every((p) => dirOf(p) === d) && !paths.some((p) => d === p || d.startsWith(`${p}/`))).sort((a, b) => a.localeCompare(b));
  const what = paths.length === 1 ? basename(paths[0]) : `${paths.length} items`;
  pick({
    placeholder: `Move ${what} into which folder?`, tag: "Move to", icon: "folder-open",
    items: options.map((d) => ({ value: d, title: d || "The vault's top", detail: d ? undefined : "/", icon: "folder" })),
    onpick: async (dir) => {
      const not: string[] = [];
      for (const p of paths) await movePath(p, inside(dir, basename(p))).catch((e) => not.push(`${basename(p)}: ${errText(e)}`));
      if (not.length) toast("Not all moved", not.join("; "), "error"); else toast(`Moved ${what}`, called(dir));
      done?.(paths.length === 1 && !not.length ? inside(dir, basename(paths[0])) : undefined);
    },
  });
}

/** Asks, then moves these to the Trash; whether anything went. */
export async function trashPaths(paths: readonly string[]): Promise<boolean> {
  const what = paths.length === 1 ? `“${paths[0]}”` : `${paths.length} items`;
  if (!(await confirmDialog(`Move ${what} to the Trash?`, "Recoverable from the Trash.", "Move to Trash"))) return false;
  let went = 0;
  for (const p of paths) await api.trash(p).then(() => { went++; }, failed(`${basename(p)} was not deleted`));
  if (went) toast(`Moved to the Trash`, what);
  return went > 0;
}

export interface FileMenu {
  /** the file or folder clicked; "" for the empty space of the folder `here` */
  path: string; dir: boolean; here?: string;
  rename: (path: string) => void;
  trash?: (path: string) => void;
  /** after a move, a delete: where the only thing moved went */
  done?: (to?: string) => void;
  /** rows of this list's own, after Open's (a quick look, an upload) */
  more?: MenuItem[];
}
export function vaultFileMenu({ path, dir, here = "", rename, trash, done, more = [] }: FileMenu): MenuItem[] {
  const into = !path ? here : dir ? path : dirOf(path);
  const create: MenuItem[] = [
    { label: "New note…", icon: "file-plus", run: () => void newFileIn(into) },
    { label: "New folder…", icon: "folder-plus", run: () => void newFolderIn(into) },
  ];
  // a folder of books, comics, films… or a Base, as one of the vault's libraries (libraries.rs guesses its kind)
  const library: MenuItem[] = path && (dir || path.endsWith(".base"))
    ? [{ label: "Show as a library", icon: "library", run: () => void addLibrary(dir ? { folder: path } : { base: path }).then((l) => l && openLibraries(l.id)) }] : [];
  const own: MenuItem[] = path ? [
    "sep",
    { label: "Rename…", icon: "edit", hint: "F2", run: () => rename(path) },
    { label: "Move to…", icon: "folder-open", run: () => moveInto([path], done) },
    "sep",
    { label: "Move to Trash…", icon: "trash", hint: "Del", danger: true, run: () => (trash ? trash(path) : void trashPaths([path]).then((ok) => { if (ok) done?.(); })) },
  ] : [];
  const [first, ...rest] = path && !dir ? fileItems(path) : [];
  if (path && !dir) return [first, ...more, ...rest, ...library, "sep", { label: "New in this folder", icon: "plus", items: create }, ...own];
  const copyPath: MenuItem[] = path ? ["sep", { label: "Copy path", icon: "copy", run: () => void navigator.clipboard.writeText(path).then(() => toast("Copied", path)) }] : [];
  return [...create, ...more, "sep", ...revealItems(into, true), ...library, ...copyPath, ...own, ...pluginMenu("file", { path: into, dir: true })];
}
