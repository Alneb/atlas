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
import { errText } from "./text";

export const projects = $state({ list: [] as Project[], error: "", open: [] as string[] });

shellPart("projects", {
  get: () => ({ open: [...projects.open] }),
  set: (v) => { if (Array.isArray(v.open)) projects.open = v.open.filter((x): x is string => typeof x === "string"); },
});
/** Folds or unfolds a row: a project (its key; one at a time, so the tabs under the list stay in sight) or one of its
 *  groups (`key/runs`). */
export function toggleRow(id: string): void {
  projects.open = projects.open.includes(id) ? projects.open.filter((x) => x !== id) : [...projects.open.filter((x) => id.includes("/") || x.includes("/")), id];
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
