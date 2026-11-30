<script lang="ts">
  // The `trash` block: what went to the vault's own trash (`.atlas/trash/<stamp>/<path>`, files.rs `to_vault_trash`):
  // a regenerated note's old copy, a triaged capture's lines, a delete where the desktop has no Trash (a phone, a
  // server's vault, the tests). Each item is kept at its old path under the stamp of the moment it went, so Restore
  // moves it back there (a free name beside it when that place is taken again). Deletes on the desktop go to the
  // system Trash (the file manager's), not here: the view says so.
  //   type: trash
  // Keys: j/k (↑/↓) move, Enter opens, r restores, Delete sends the item on to the system Trash (asked first).
  import { onMount, tick } from "svelte";
  import { api } from "../../lib/api";
  import { openPath } from "../../lib/dock";
  import { confirmDialog } from "../../lib/confirm";
  import { toast } from "../../lib/state.svelte";
  import { errText } from "../../lib/text";
  import Icon from "../Icon.svelte";

  const ROOT = ".atlas/trash";
  /** One thing that went to the trash: where it is now, where it was, when, and whether it is a folder. */
  interface Item { at: string; was: string; when: Date | null; dir: boolean }

  let items = $state<Item[]>([]);
  let loading = $state(true);
  let error = $state("");
  let filter = $state("");
  let focus = $state(0);
  let list = $state<HTMLElement>();

  // `20261130-142501` (or `…-1` when that second was taken twice) → that moment
  function stampTime(stamp: string): Date | null {
    const m = /^(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/.exec(stamp);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : null;
  }

  // Under a stamp the old path is kept folder by folder: a run of single folders is the path's way down, and the item
  // is where it branches or ends (a file, or a folder that went as a whole). Bounded, as a trash may be large.
  async function itemsOf(stamp: string): Promise<Item[]> {
    const when = stampTime(stamp);
    const out: Item[] = [];
    const walk = async (path: string, depth: number): Promise<void> => {
      const kids = await api.tree(path, true);
      if (kids.length === 1 && kids[0].kind === "dir" && depth < 24) return walk(kids[0].path, depth + 1);
      if (kids.length === 1 && kids[0].kind === "file") { out.push(item(kids[0].path, false)); return; }
      if (path !== `${ROOT}/${stamp}`) { out.push(item(path, true)); return; }
      for (const k of kids) out.push(item(k.path, k.kind === "dir")); // several things in one second
    };
    const item = (at: string, dir: boolean): Item => ({ at, was: at.slice(ROOT.length + stamp.length + 2), when, dir });
    await walk(`${ROOT}/${stamp}`, 0);
    return out;
  }

  async function load(): Promise<void> {
    loading = true;
    error = "";
    try {
      const stamps = (await api.tree(ROOT, true).catch(() => [])).filter((e) => e.kind === "dir").map((e) => e.name);
      const all = (await Promise.all(stamps.map(itemsOf))).flat();
      items = all.sort((a, b) => (b.when?.getTime() ?? 0) - (a.when?.getTime() ?? 0) || a.was.localeCompare(b.was));
    } catch (e) {
      error = errText(e);
    } finally {
      loading = false;
    }
  }
  onMount(() => void load());

  const shown = $derived.by(() => {
    const q = filter.trim().toLowerCase();
    return q ? items.filter((i) => i.was.toLowerCase().includes(q)) : items;
  });
  $effect(() => { if (focus >= shown.length) focus = Math.max(0, shown.length - 1); });

  // Back to its old place; taken since, beside it as `name (restored).ext`, `name (restored 2).ext`…
  async function freePlace(was: string): Promise<string> {
    if (!(await api.exists(was))) return was;
    const slash = was.lastIndexOf("/");
    const dir = was.slice(0, slash + 1), name = was.slice(slash + 1);
    const dot = name.lastIndexOf(".");
    const [stem, ext] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
    for (let n = 1; n < 100; n++) {
      const to = `${dir}${stem} (restored${n > 1 ? ` ${n}` : ""})${ext}`;
      if (!(await api.exists(to))) return to;
    }
    throw new Error(`no free name beside ${was}`);
  }

  async function restore(i: Item): Promise<void> {
    try {
      const to = await freePlace(i.was);
      const dir = to.includes("/") ? to.slice(0, to.lastIndexOf("/")) : "";
      if (dir && !(await api.exists(dir))) await api.mkdir(dir);
      await api.move(i.at, to);
      toast(`Restored ${to}`, to === i.was ? "Back where it was." : `${i.was} is taken: it is beside it.`, "success", 9000, { label: "Open", run: () => void openPath(to) });
      await load();
    } catch (e) {
      toast(`Could not restore ${i.was}`, errText(e), "error");
    }
  }

  async function forget(i: Item): Promise<void> {
    if (!(await confirmDialog(`Send “${i.was}” to the system Trash?`, "It leaves the vault; the file manager's Trash can still bring it back.", "Move to Trash"))) return;
    try {
      await api.trash(i.at);
      await load();
    } catch (e) {
      toast(`Could not remove ${i.was}`, errText(e), "error");
    }
  }

  const open = (i: Item) => { if (!i.dir) void openPath(i.at); };
  const ago = (d: Date | null) => (d ? d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "");

  async function keys(e: KeyboardEvent): Promise<void> {
    if ((e.target as HTMLElement).closest("input")) return;
    const i = shown[focus];
    const k = e.key;
    if (k === "j" || k === "ArrowDown") focus = Math.min(shown.length - 1, focus + 1);
    else if (k === "k" || k === "ArrowUp") focus = Math.max(0, focus - 1);
    else if (k === "Enter" && i) open(i);
    else if (k === "r" && i) void restore(i);
    else if (k === "Delete" && i) void forget(i);
    else return;
    e.preventDefault();
    await tick();
    list?.querySelector<HTMLElement>(`[data-row="${focus}"]`)?.focus();
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="trash" data-testid="trash-view" onkeydown={keys}>
  <div class="head">
    <Icon name="trash" size={15} />
    <span class="title">Vault trash</span>
    <input class="filter" type="search" placeholder="Filter…" aria-label="Filter the trash" bind:value={filter} />
    <button class="icon-btn" title="Read the trash again" aria-label="Refresh" onclick={() => void load()}><Icon name="refresh" size={13} /></button>
  </div>
  <p class="about">Old copies a feature replaced, triaged captures, and deletes where there is no system Trash. Notes you delete on the desktop go to the system Trash (your file manager's).</p>
  {#if error}
    <p class="empty">{error}</p>
  {:else if loading && !items.length}
    <p class="empty">Reading the trash…</p>
  {:else if !shown.length}
    <p class="empty">{items.length ? "Nothing matches." : "The vault's trash is empty."}</p>
  {:else}
    <ul bind:this={list}>
      {#each shown as i, n (i.at)}
        <li class:focus={n === focus}>
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <div class="row" data-row={n} tabindex={n === focus ? 0 : -1} onfocus={() => (focus = n)} ondblclick={() => open(i)}>
            <Icon name={i.dir ? "folder" : "file"} size={14} />
            <span class="was" title={i.at}>{i.was}</span>
            <span class="when">{ago(i.when)}</span>
            <span class="acts">
              {#if !i.dir}<button class="btn" onclick={() => open(i)} title="Open it where it is (in the trash)">Open</button>{/if}
              <button class="btn primary" onclick={() => void restore(i)} title="Move it back to {i.was}">Restore</button>
              <button class="icon-btn" onclick={() => void forget(i)} title="Send it on to the system Trash" aria-label="Remove {i.was}"><Icon name="close" size={12} /></button>
            </span>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .trash { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; font-family: var(--font-ui); font-size: calc(13px * var(--ui-scale, 1)); color: var(--text); min-height: 0; }
  .head { display: flex; align-items: center; gap: 8px; color: var(--text-muted); }
  .title { font-weight: 600; color: var(--text); }
  .filter { margin-left: auto; width: min(220px, 40%); height: calc(26px * var(--ui-scale, 1)); padding: 0 8px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text); font: inherit; }
  .filter:focus { outline: none; border-color: var(--accent); }
  .about { margin: 0 0 4px; color: var(--text-faint); font-size: .92em; }
  .empty { margin: 12px 2px; color: var(--text-faint); }
  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1px; overflow: auto; }
  .row { display: flex; align-items: center; gap: 8px; min-height: calc(30px * var(--ui-scale, 1)); padding: 0 6px; border-radius: var(--radius-sm); color: var(--text-muted); outline: none; }
  .row:hover, li.focus .row:focus-visible { background: var(--bg-hover); }
  li.focus .row:focus-visible { box-shadow: inset 0 0 0 1px var(--accent); }
  .was { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text); }
  .when { flex: none; color: var(--text-faint); font-size: .92em; font-variant-numeric: tabular-nums; }
  .acts { flex: none; display: flex; align-items: center; gap: 4px; opacity: 0; }
  .row:hover .acts, .row:focus-within .acts, li.focus .acts { opacity: 1; }
  .btn { height: calc(24px * var(--ui-scale, 1)); padding: 0 9px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text); font: inherit; font-size: .92em; cursor: pointer; }
  .btn:hover { border-color: var(--border-strong); }
  .btn.primary { border-color: var(--accent); color: var(--accent); }
</style>
