// What a dragged row carries, between the sidebar's tree (panes/Files.svelte) and explorer tabs (panes/Explorer.svelte).
import { app } from "../state.svelte";
import { api } from "../api";
import { basename } from "../paths";

/** A vault path. */
export const VAULT_DRAG = "application/x-atlas-path";
/** Beside VAULT_DRAG when the row is a folder: during a drag only the types can be read, and the dock opens files only. */
export const VAULT_DIR_DRAG = "application/x-atlas-folder";
/** A remote row (SSH, copyparty): where it is. */
export const REMOTE_DRAG = "application/x-atlas-remote";
export type RemoteRow = { source: string; place: string; path: string; dir: boolean };

/** The vault row being dragged, kept here as well: WebKit's drag can lose a page's own types on the way (a drop saw
 *  only `text/uri-list`), as dockview keeps its tab drags in memory. Cleared once the drag ends anywhere. */
let current: { path: string; dir: boolean } | null = null;
if (typeof window !== "undefined") for (const ev of ["dragend", "drop", "pointerdown"]) window.addEventListener(ev, () => setTimeout(() => { current = null; }, 0), true); // WebKitGTK may send no dragend
/** The vault file or folder a drag carries: its own type when it came through, else the drag started here. */
export function draggedVault(dt: DataTransfer | null): { path: string; dir: boolean } | null {
  const path = dt?.getData(VAULT_DRAG);
  if (path) return { path, dir: !!dt?.types.includes(VAULT_DIR_DRAG) };
  return current;
}
/** During dragover (whose data cannot be read): whether a vault file (not a folder) is being dragged. */
export const draggingVaultFile = (dt: DataTransfer | null): boolean =>
  dt?.types.includes(VAULT_DRAG) ? !dt.types.includes(VAULT_DIR_DRAG) : !!current && !current.dir;

/** A row of the tree or an explorer starts a drag: a vault path (also as text, for a terminal or a note), or a remote
 *  row. A vault row also leaves the app as a file: `text/uri-list` (Linux file managers, WebKitGTK) when the vault is on
 *  this computer, and `DownloadURL` (Chromium: WebView2 on Windows, a browser) for a file. */
export function dragRow(dt: DataTransfer, row: { vault: true; path: string; dir?: boolean } | ({ vault: false } & RemoteRow)): void {
  if (row.vault) {
    current = { path: row.path, dir: !!row.dir };
    dt.setData(VAULT_DRAG, row.path);
    if (row.dir) dt.setData(VAULT_DIR_DRAG, "1");
    dt.setData("text/plain", row.path);
    const root = app.workspace?.root;
    if (root && isLocalCore()) dt.setData("text/uri-list", fileUrl(root, row.path));
    // `mime:name:url` — a ':' in the name would split it wrong, so such a file goes without
    if (!row.dir && !basename(row.path).includes(":")) dt.setData("DownloadURL", `application/octet-stream:${basename(row.path)}:${new URL(api.rawUrl(row.path), location.href).href}`);
  } else { current = null; dt.setData(REMOTE_DRAG, JSON.stringify({ source: row.source, place: row.place, path: row.path, dir: row.dir } satisfies RemoteRow)); }
  dt.effectAllowed = "copyMove";
}

/** The page is served by a core on this computer, so the vault's root is a path here. */
const isLocalCore = (): boolean => ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);

/** `file://` for a vault path, on Linux (`/home/u/v`) and Windows (`C:\v`) roots alike. */
export function fileUrl(root: string, path: string): string {
  const abs = `${root.replace(/\\/g, "/").replace(/\/+$/, "")}/${path}`;
  return `file://${abs.startsWith("/") ? "" : "/"}${encodeURI(abs).replace(/[?#]/g, encodeURIComponent)}`;
}

/** Something an explorer takes: files from this computer, a vault path, a remote row. */
export const takesDrop = (dt: DataTransfer | null): boolean => {
  const t = dt?.types ?? [];
  return t.includes(VAULT_DRAG) || t.includes(REMOTE_DRAG) || t.includes("Files");
};

/** What was dropped. */
export type Dropped = { files: File[] } | { vault: string } | { remote: RemoteRow } | null;
export function dropped(dt: DataTransfer): Dropped {
  if (dt.files.length) return { files: [...dt.files] };
  const vault = dt.getData(VAULT_DRAG);
  if (vault) return { vault };
  const r = dt.getData(REMOTE_DRAG);
  return r ? { remote: JSON.parse(r) as RemoteRow } : null;
}
