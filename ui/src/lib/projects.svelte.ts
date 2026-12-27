// The vault's projects and what belongs to each, for the sidebar's `projects` block. A project is a note of
// `type: Project`, or any name that `project:` properties point at (it needs no note of its own). Everything whose
// `project:` names it is its own: notes, runs (`type: Run`) and papers (`type: Literature`, or under refs/). Its code
// is the folder of `projects/` with the same name, however written ("Sub-bath diagrams" is projects/subbath-diagrams).
import { api } from "./api";
import { getDock } from "./dock-instance";
import { nextTerminalN } from "./dock-panels";
import { open } from "./nav";
import { groupProjects, type Project } from "./projects-group";
import { onVaultChange, vaultFiles, vaultReady } from "./vault";
import { reloadOnChange } from "./reload-on-change";
import { saveShellPrefs, shellPart } from "./shell-prefs";
import { addSideTool } from "./side-tools.svelte";
import { errText } from "./text";

export const projects = $state({ list: [] as Project[], error: "", /** the one gone into (its key), or "" for the list */ at: "" });

shellPart("projects", {
  get: () => ({ at: projects.at }),
  set: (v) => { if (typeof v.at === "string") projects.at = v.at; },
});
/** Goes into a project, or back to the list (""). */
export function enterProject(key: string): void {
  projects.at = key;
  saveShellPrefs("projects");
}

const SRC = `type: list
from: "folder:"
filters: {or: [project, 'type == "Project"', 'type == "project"']}
columns: [project, type, status, study, started]
`;

async function load(): Promise<void> {
  try {
    const [{ rows }] = await Promise.all([api.view("", SRC), vaultReady()]);
    projects.list = groupProjects(rows, vaultFiles());
    projects.error = "";
  } catch (e) { projects.error = errText(e); }
}

/** Projects among the side panel's tools, once the vault has one: a vault without never shows an empty tool. */
export async function offerProjects(): Promise<void> {
  const look = async () => {
    if (!projects.list.length) await load();
    if (projects.list.length) { addSideTool({ plugin: "", type: "projects", title: "Projects", icon: "projects" }); off(); }
  };
  const off = reloadOnChange(() => void look(), { wait: 5000, wants: (p) => p.endsWith(".md") });
  await look();
}

/** Keeps the list current while a block shows it. */
export function watchProjects(host: () => Element | null | undefined): () => void {
  void load();
  const off = reloadOnChange(() => void load(), { wait: 1500, wants: (p) => p.endsWith(".md"), host });
  const offVault = onVaultChange(() => void load());
  return () => { off(); offVault(); };
}

/** The shells opened in a project, still open. */
export const shellsOf = (p: Project, openIds: readonly string[]) =>
  (getDock()?.panels ?? []).filter((x) => openIds.includes(x.id) && x.params?.kind === "terminal" && !!p.code && x.params.cwd === p.code)
    .map((x) => ({ id: x.id, title: x.title ?? "Shell" }));
export function openShell(p: Project): void {
  open({ kind: "terminal", preset: "shell", n: nextTerminalN(), title: p.title, cwd: p.code });
}
export const openCode = (p: Project): void => { if (p.code) open({ kind: "explorer", source: "vault", place: "", path: p.code }); };
