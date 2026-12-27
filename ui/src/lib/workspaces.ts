// Layouts as files (docs/guides/SHELL.md). Two kinds, both plain JSON of the dock (which tabs, where):
//   .atlas/cache/layout.json        the current layout, saved as it changes and restored on start —
//                                   per machine, deletable; the browser and the desktop app share it
//   .atlas/workspaces/<name>.json   a named arrangement the user saved ("Read paper", "Write"):
//                                   switching to it restores all the context of a task at once
// Every workspace is also a command (`workspace.<name>`), so it can have a shortcut. The sidebar's layouts button
// (`openWorkspacesMenu`) lists them with the one this window last opened or saved marked, and updates, renames and
// deletes them (a deleted one goes to `.atlas/trash/`).
import { errText } from "./text";
import type { Action } from "./command-list";
import { api, apiBase, vaultScoped } from "./api";
import { reloadOnChange } from "./reload-on-change";
import { applyLayout, currentLayout, onLayoutChange } from "./dock";
import { fullscreen } from "./fullscreen.svelte";
import { addCommands, setCommands } from "./keymap.svelte";
import { pick } from "./palette.svelte";
import { popMenu, type MenuItem } from "./menu";
import { load, drop, KEYS } from "./prefs";
import { parkAll } from "./registry";
import { toast } from "./state.svelte";
import { exists, readText } from "./vault-files";

const CURRENT = ".atlas/cache/layout.json";
const SESSION = vaultScoped("atlas.session");
// this window's own layout: two windows on one vault (the app and a browser tab) share the file
// above, and a reload must bring back what THIS window showed, not what the other one saved last
const OWN = vaultScoped("atlas.layout.window");
const ownLayout = (): unknown | null => { try { const t = sessionStorage.getItem(OWN); return t ? JSON.parse(t) : null; } catch { return null; } };
const DIR = ".atlas/workspaces";
const fileOf = (name: string) => `${DIR}/${name}.json`;
const cleanName = (raw: string) => raw.trim().replace(/[\\/:*?"<>|]/g, "-");
// the workspace this window last opened or saved (per window and vault, like its own layout): the menu marks it and
// offers to update it
const ACTIVE = vaultScoped("atlas.workspace.active");
const activeName = (): string => { try { return sessionStorage.getItem(ACTIVE) ?? ""; } catch { return ""; } };
const setActive = (name: string) => { try { if (name) sessionStorage.setItem(ACTIVE, name); else sessionStorage.removeItem(ACTIVE); } catch { /* unmarked */ } };

/** A file's JSON, or null when it is missing or unreadable. */
async function readJson(path: string): Promise<unknown | null> {
  const text = await readText(path);
  try { return text === null ? null : JSON.parse(text); } catch { return null; }
}

/** True when this window was already showing Atlas (a reload), false on a fresh start. */
function sameSession(): boolean {
  try {
    const seen = sessionStorage.getItem(SESSION) === "1";
    sessionStorage.setItem(SESSION, "1");
    return seen;
  } catch { return false; }
}

/** On start: the layout as it was left. `acrossSessions` is the "reopen tabs on start" setting; a
 *  reload of the same window keeps its tabs either way. Before the file existed the layout lived in
 *  the browser's storage; that one is used once, then forgotten. Returns whether one was restored. */
export async function restoreLayout(acrossSessions: boolean): Promise<boolean> {
  const reload = sameSession();
  const legacy = load<unknown>(KEYS.layout, null);
  drop(KEYS.layout);
  if (!acrossSessions && !reload) return false;
  const saved = (reload ? ownLayout() : null) ?? (await readJson(CURRENT)) ?? legacy;
  return saved ? applyLayout(saved) : false;
}

/** From now on, write the layout to its file a moment after it changes. */
export function autosaveLayout(): () => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  let last = "";
  let dirty = false;
  const put = (text: string, keepalive: boolean) =>
    fetch(`${apiBase()}/api/file`, { method: "PUT", keepalive, headers: { "x-atlas": "1", "content-type": "application/json" }, body: JSON.stringify({ path: CURRENT, text }) });
  const write = () => {
    clearTimeout(t);
    if (!dirty || fullscreen.on) return; // fullscreen hides groups for a look: saved once it is left
    dirty = false;
    const text = JSON.stringify(currentLayout());
    if (text === last) return;
    last = text;
    try { sessionStorage.setItem(OWN, text); } catch { /* the file still has it */ }
    // `keepalive`: the request outlives the page (a save in flight must survive a reload or the window
    // closing). Browsers cap such bodies (~64 kB): a larger layout goes as a normal request.
    void put(text, true).catch(() => put(text, false)).catch((e) => console.warn("[atlas] layout not saved", e));
  };
  const off = onLayoutChange(() => { dirty = true; clearTimeout(t); t = setTimeout(write, 400); });
  const leave = () => write();
  window.addEventListener("pagehide", leave);
  return () => { off(); clearTimeout(t); window.removeEventListener("pagehide", leave); };
}

// --- named workspaces ---------------------------------------------------------------------------

export async function listWorkspaces(): Promise<string[]> {
  const entries = (await exists(DIR)) ? await api.tree(DIR).catch(() => []) : [];
  return entries.filter((e) => e.kind === "file" && e.name.endsWith(".json")).map((e) => e.name.replace(/\.json$/, "")).sort((a, b) => a.localeCompare(b));
}

/** The current tabs written as workspace `name` (a new one, or over the one of that name). */
export async function saveWorkspace(name: string, updated = false): Promise<void> {
  const clean = cleanName(name);
  if (!clean) return;
  try {
    await api.putFile(fileOf(clean), JSON.stringify(currentLayout(), null, 1));
    setActive(clean);
    if (updated) toast(`Workspace “${clean}” updated`, "It now opens the tabs as they are.", "success");
    else toast(`Workspace “${clean}” saved`, `Switch to it from the sidebar's layouts button or the palette, or give it a shortcut (${fileOf(clean)})`, "success");
  } catch (e) { toast("Workspace not saved", errText(e), "error"); }
}

/** Workspace `from` called `to` (its file moved; refused when `to` is taken). */
export async function renameWorkspace(from: string, to: string): Promise<void> {
  const clean = cleanName(to);
  if (!clean || clean === from) return;
  if ((await listWorkspaces()).includes(clean)) { toast(`A workspace is already called “${clean}”`, "Pick another name.", "error"); return; }
  try {
    await api.move(fileOf(from), fileOf(clean));
    if (activeName() === from) setActive(clean);
  } catch (e) { toast("Workspace not renamed", errText(e), "error"); }
}

/** Workspace `name` gone, its file to the vault's trash (restorable from there). */
export async function deleteWorkspace(name: string): Promise<void> {
  try {
    await api.trash(fileOf(name));
    if (activeName() === name) setActive("");
    toast(`Workspace “${name}” deleted`, "Its file is in .atlas/trash/.", "success");
  } catch (e) { toast("Workspace not deleted", errText(e), "error"); }
}

export async function switchWorkspace(name: string): Promise<void> {
  const layout = await readJson(fileOf(name));
  if (!layout) { toast(`No workspace “${name}”`, `${fileOf(name)} is missing or not valid JSON.`, "error"); return; }
  // unsaved text first: the tabs about to close must not take edits with them
  await Promise.race([Promise.allSettled(parkAll()), new Promise((r) => setTimeout(r, 2000))]);
  if (applyLayout(layout)) setActive(name);
  else toast(`Workspace “${name}” could not be opened`, "Its file does not describe a layout.", "error");
}

function askSave(): void {
  pick({
    placeholder: "Name this arrangement of tabs (e.g. Read paper)…", tag: "Save workspace", icon: "panel-left",
    items: async () => (await listWorkspaces()).map((n) => ({ value: n, title: `Replace “${n}”`, section: "Saved" })),
    typed: (t) => `Save as “${t}”`,
    onpick: (v) => saveWorkspace(v),
  });
}
function askSwitch(): void {
  pick({
    placeholder: "Switch to a workspace…", tag: "Workspace", icon: "panel-left",
    items: async () => {
      const names = await listWorkspaces();
      return names.length ? names.map((n) => ({ value: n, title: n }))
        : [{ value: "", title: "No saved workspaces yet", detail: "Arrange your tabs, then run “Workspace: save current as…”" }];
    },
    onpick: (v) => { if (v) void switchWorkspace(v); },
  });
}

function askRename(name: string): void {
  pick({
    placeholder: `A new name for “${name}”…`, tag: "Rename workspace", icon: "edit", items: [],
    typed: (t) => `Rename to “${t}”`, typedAs: { section: "", icon: "edit" },
    onpick: (v) => void renameWorkspace(name, v),
  });
}

/** The layouts menu (the sidebar's button), at `x`, `y`: each saved workspace (the active one marked), updating the
 *  active one, saving the tabs as a new one, and a submenu per workspace to overwrite, rename or delete it. */
export async function openWorkspacesMenu(x: number, y: number, onclose?: () => void): Promise<void> {
  const names = await listWorkspaces().catch(() => [] as string[]);
  const active = names.includes(activeName()) ? activeName() : "";
  const items: MenuItem[] = names.length
    ? names.map((n): MenuItem => ({ label: n, detail: n === active ? "open" : undefined, icon: n === active ? "check" : "panel-left", run: () => void switchWorkspace(n) }))
    : [{ info: "No saved workspaces yet", detail: "Arrange your tabs, then save them here" }];
  items.push("sep");
  if (active) items.push({ label: `Update “${active}”`, detail: "with the tabs as they are", icon: "refresh", run: () => void saveWorkspace(active, true) });
  items.push({ label: "Save the tabs as a workspace…", icon: "plus", run: () => setTimeout(askSave, 0) });
  if (names.length) items.push({
    label: "Manage", icon: "sliders",
    items: names.map((n): MenuItem => ({ label: n, items: [
      { label: "Open", icon: "arrow-right", run: () => void switchWorkspace(n) },
      { label: "Overwrite with the tabs as they are", icon: "refresh", run: () => void saveWorkspace(n, true) },
      { label: "Rename…", icon: "edit", run: () => setTimeout(() => askRename(n), 0) },
      "sep",
      { label: "Delete", icon: "trash", danger: true, run: () => void deleteWorkspace(n) },
    ] })),
  });
  popMenu({ x, y, items, head: { title: "Workspaces", detail: "saved arrangements of tabs", icon: "columns" } }, onclose);
}

const PREFIX = "workspace.";
const fixed: Action[] = [
  { id: "ui.workspace.save", title: "Workspace: save the current tabs as…", run: askSave },
  { id: "ui.workspace.switch", title: "Workspace: switch to…", keys: "Ctrl+Alt+W", run: askSwitch },
];

/** One command per saved workspace, kept in step with the folder. */
async function syncCommands(): Promise<void> {
  setCommands(PREFIX, (await listWorkspaces()).map((n): Action => ({ id: `${PREFIX}${n}`, title: `Workspace: ${n}`, run: () => switchWorkspace(n) })));
}

export function initWorkspaces(): () => void {
  addCommands(fixed);
  void syncCommands();
  return reloadOnChange(() => void syncCommands(), { wait: 0, wants: (p) => p.startsWith(`${DIR}/`) });
}
