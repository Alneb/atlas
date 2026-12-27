<script lang="ts">
  // The library page every library is drawn with: a source (the plugin API's LibrarySource) gives the items and what
  // can be done with one; this page searches, sorts, narrows by tab, group or tag, and shows the selected one. The
  // app's own pieces it is built with — icons, the dropdown, the rectangle that picks — are the app's sources, bundled.
  import { onMount, untrack } from "svelte";
  import { errText } from "../../../../../ui/src/lib/text";
  import { superOf } from "../../../../../ui/src/lib/keys";
  import { marquee } from "../../../../../ui/src/lib/marquee";
  import Select from "../../../../../ui/src/components/Select.svelte";
  import type { LibraryAction, LibraryDetail, LibraryForm, LibraryItem, LibrarySource, PluginApi } from "../../../../../ui/src/lib/plugin-api";
  import { continueRow, counted, groupTree, inGroup, GROUP_SEP, matches, place, seen, sortByColumn, sortItems, type Density, type Layout, type TablePlace } from "./library";
  import Icon from "./Icon.svelte";
  import LibraryCover from "./LibraryCover.svelte";
  import Stars from "./Stars.svelte";

  let { atlas, source }: { atlas: PluginApi; source: LibrarySource } = $props();
  /** Items in the Continue row at most. */
  const CONTINUE = 8;
  const toast = (title: string, body?: string, kind: "info" | "error" = "info", timeout?: number) => atlas.toast(title, body, kind, { timeout });
  const richTitle = (t: string) => atlas.richTitle(t);
  // what the source gave last, shown at once when the page comes back to it (a tab switch, a pane reopened) while it
  // loads again behind: an Audiobookshelf or Suwayomi asked from scratch left the page blank for seconds
  let items = $state<LibraryItem[]>(untrack(() => seen.get(source.id) ?? []));
  let error = $state("");
  let q = $state(untrack(() => place.get(source.id)?.q ?? ""));
  // what the side narrows to: a group (collections, shelves) or a tag
  type Scope = { kind: "all" } | { kind: "group"; name: string } | { kind: "tag"; name: string };
  // where the page was, kept per source for the page's life: coming back (Back after opening a paper, a tab switch)
  // finds the same item picked, the same tab, search and scroll, not the list's top with nothing picked
  const was = untrack(() => place.get(source.id));
  let scope = $state<Scope>(was?.scope ?? { kind: "all" });
  let tab = $state<string | null>(was?.tab ?? null);
  let tagsOpen = $state(false);
  let selId = $state<string | null>(untrack(() => place.get(source.id)?.selId ?? null));
  // a page's source never changes: its defaults are read once. The catalog plugin's own "Libraries" settings
  // (default_layout, default_density) seed a source the page has not been on yet; a per-source choice always wins.
  // (the pane's API carries `settings` as a property, kept current after a save; an older app has none)
  const viewDefaults = untrack(() => ((atlas as unknown as { settings?: Record<string, unknown> }).settings ?? {}) as { default_layout?: Layout; default_density?: Density });
  let sortId = $state(untrack(() => place.get(source.id)?.sortId ?? source.sorts[0]?.id ?? ""));
  let layout = $state<Layout>(untrack(() => {
    const saved = place.get(source.id)?.layout, d = viewDefaults.default_layout;
    return saved ?? (d && source.layouts.includes(d) ? d : source.layouts[0]);
  }));
  let density = $state<Density>(untrack(() => place.get(source.id)?.density ?? viewDefaults.default_density ?? "comfortable"));
  let tools = $state<LibraryAction[]>([]);
  let list: HTMLDivElement;

  // the table layout: the columns a source offers, which are shown (and their order and widths), and the column the
  // list is sorted by. The title column is always first and always shown; the rest the user picks and resizes.
  const allCols = $derived(source.columns ?? []);
  const titleCol = $derived(allCols[0]);
  const defaultShown = () => allCols.filter((c) => c.on !== false).map((c) => c.key);
  let table = $state<TablePlace>(untrack(() => place.get(source.id)?.table ?? { shown: defaultShown(), widths: {}, by: null, desc: false }));
  // only known columns, title first, in the saved order
  const shownCols = $derived([titleCol, ...table.shown.map((k) => allCols.find((c) => c.key === k)).filter((c): c is NonNullable<typeof c> => !!c && c !== titleCol)].filter(Boolean));
  const colWidth = (key: string, fallback: number) => table.widths[key] ?? allCols.find((c) => c.key === key)?.width ?? fallback;
  let colsMenuAt = $state<{ x: number; y: number } | null>(null);
  function toggleCol(key: string) {
    table = { ...table, shown: table.shown.includes(key) ? table.shown.filter((k) => k !== key) : [...table.shown, key] };
  }
  function sortByCol(key: string) {
    table = table.by === key ? { ...table, desc: !table.desc } : { ...table, by: key, desc: false };
  }
  // drag a header's right edge to resize that column
  let resizing: { key: string; x0: number; w0: number } | null = null;
  function startResize(e: PointerEvent, key: string) {
    e.preventDefault(); e.stopPropagation();
    resizing = { key, x0: e.clientX, w0: colWidth(key, 120) };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onResize(e: PointerEvent) {
    if (!resizing) return;
    const w = Math.max(56, Math.min(520, resizing.w0 + (e.clientX - resizing.x0)));
    table = { ...table, widths: { ...table.widths, [resizing.key]: w } };
  }
  const endResize = () => { resizing = null; };

  async function load() {
    try {
      // an item that did not change keeps its object, so its card and cover are not drawn again: a sync rewriting notes
      // one by one redrew the whole library each time
      const before = new Map(items.map((i) => [i.id, i]));
      // everything there is: the vault's own first, then what each server holds under its name (`sorted`)
      const loaded = await source.load();
      items = loaded.map((i) => { const o = before.get(i.id); return o && JSON.stringify(o) === JSON.stringify(i) ? o : i; });
      seen.set(source.id, items);
      error = "";
    }
    catch (e) { error = errText(e); }
  }

  const groups = $derived(counted(items, (i) => i.groups, source.groupOrder));
  // groups named as paths (a server's folders) are a tree: the top ones open at first
  const isTree = $derived(groups.some(([g]) => g.includes(GROUP_SEP)));
  let opened = $state<string[]>([]), closed = $state<string[]>([]);
  const openSet = $derived(new Set([...opened, ...groups.map(([g]) => g.split(GROUP_SEP)[0])].filter((p) => !closed.includes(p))));
  const treeRows = $derived(isTree ? groupTree(groups, openSet) : []);
  function toggle(path: string) {
    if (openSet.has(path)) { opened = opened.filter((p) => p !== path); closed = [...closed, path]; }
    else { closed = closed.filter((p) => p !== path); opened = [...opened, path]; }
  }
  const tags = $derived(counted(items, (i) => i.tags));
  const tabCounts = $derived.by(() => {
    const all = items; // read first: a source's tabs may be empty until its first load, and the count must follow
    const tabs = typeof source.tabs === "function" ? source.tabs() : (source.tabs ?? []);
    return tabs.map((t) => ({ ...t, n: all.filter((i) => i.tab === t.id).length })).filter((t) => t.n || t.always);
  });
  const isScope = (kind: Scope["kind"], name?: string) => scope.kind === kind && (kind === "all" || (scope as { name: string }).name === name);
  const inScope = (i: LibraryItem) =>
    (!tab || i.tab === tab) && (scope.kind === "all" || (scope.kind === "group" ? inGroup(i.groups, scope.name) : (i.tags ?? []).includes(scope.name)));
  const shown = $derived(items.filter((i) => inScope(i) && matches(i, q)));
  // the vault's own things first; a service's (Suwayomi's series, Jellyfin's films) after, each under "From <service>"
  const fromOf = (i: LibraryItem | undefined) => (i ? i.from ?? source.from ?? "" : "");
  const sorted = $derived.by(() => {
    const col = layout === "table" && table.by ? allCols.find((c) => c.key === table.by) : null;
    const all = col ? sortByColumn(shown, col, table.desc) : sortItems(shown, source.sorts.find((s) => s.id === sortId) ?? { id: "" });
    const services = [...new Set(all.map(fromOf).filter(Boolean))];
    return [...all.filter((i) => !fromOf(i)), ...services.flatMap((f) => all.filter((i) => fromOf(i) === f))];
  });
  const ownCount = $derived(items.filter((i) => !fromOf(i)).length);
  const homeOf = (from: string) => source.homes?.find((h) => h.from === from);
  const sel = $derived(sorted.find((i) => i.id === selId) ?? sorted[0] ?? null);
  // what you were reading or listening to: the tab's unfinished items by when they were last used (not while searching
  // or narrowed to a group, where it would hide what was asked for)
  // what you were in the middle of is the vault's (a service's own Continue is its app's), unless all is a service's
  const continuing = $derived(q || scope.kind !== "all" ? [] : continueRow(items.filter((i) => (!tab || i.tab === tab) && (!ownCount || !fromOf(i))), CONTINUE));
  /** An item opened as a double click does (the source's `open`), else picked. */
  function openItem(i: LibraryItem) {
    if (source.open) source.open(i);
    else { selId = i.id; picked = [i.id]; }
  }
  // narrow (a phone, a thin pane): one column, the groups a row of chips, the item's card a sheet opened by a tap —
  // never the first item's card by itself, which kept a third of a phone's width
  let width = $state(1000);
  const narrow = $derived(width < 700);
  const sheet = $derived(narrow ? (selId !== null && sel?.id === selId ? sel : null) : sel);
  let detail = $state<LibraryDetail | null>(null);
  $effect(() => {
    const s = sel;
    if (!s) { detail = null; return; }
    const d = untrack(() => source.detail(s));
    if (!(d instanceof Promise)) { detail = d; return; }
    let live = true;
    void d.then((x) => { if (live) detail = x; }, (e) => { if (live) error = errText(e); });
    return () => { live = false; };
  });

  // an action's form (Edit) and an action that asks first (Delete…)
  let form = $state<{ def: LibraryForm; values: Record<string, string> } | null>(null);
  async function act(a: LibraryAction) {
    if ("edit" in a) { form = { def: a.edit, values: Object.fromEntries(a.edit.fields.map((f) => [f.key, f.value])) }; return; }
    if ("confirm" in a && !(await atlas.confirm(a.confirm.title, { hint: a.confirm.hint, ok: a.confirm.button, danger: true }))) return;
    await run(a.run);
  }
  async function run(f: () => unknown) {
    try { await f(); } catch (e) { toast("It did not work", errText(e), "error"); }
    await load();
  }
  async function save() {
    if (!form) return;
    try { await form.def.save(form.values); form = null; await load(); }
    catch (e) { toast("Could not save", errText(e), "error"); }
  }
  const selected = $derived(sel?.id);
  $effect(() => { void selected; form = null; }); // another item: its own form, not this one's (a reload keeps it)

  let adding = $state(false);
  let addText = $state("");
  async function add() {
    if (!source.add || !addText.trim() || adding) return;
    adding = true;
    try {
      const id = await source.add.run(addText.trim());
      await load();
      if (id) selId = id;
      addText = "";
    } catch (e) { toast("Could not add it", errText(e), "error", 9000); }
    finally { adding = false; }
  }

  let dragging = $state(false);
  async function drop(e: DragEvent) {
    e.preventDefault();
    dragging = false;
    if (!source.drop) return;
    const files = [...(e.dataTransfer?.files ?? [])].filter((f) => source.drop!.accept.test(f.name));
    if (!files.length) { toast("Nothing here can take these files"); return; }
    const id = await source.drop.run(files);
    await load();
    if (id) selId = id;
  }

  // items dragged onto a group at the side go there (source.regroup): the picked ones when the dragged card is one of them
  const MOVE_TYPE = "text/x-atlas-library";
  let dropOn = $state<string | null>(null);
  function dragItem(e: DragEvent, i: LibraryItem) {
    const ids = picked.length > 1 && pickedSet.has(i.id) ? picked : [i.id];
    e.dataTransfer?.setData(MOVE_TYPE, JSON.stringify(ids));
    if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
  }
  const groupDrop = (name: string) => ({
    ondragover: (e: DragEvent) => { if (source.regroup && e.dataTransfer?.types.includes(MOVE_TYPE)) { e.preventDefault(); dropOn = name; } },
    ondragleave: () => { if (dropOn === name) dropOn = null; },
    ondrop: async (e: DragEvent) => {
      const ids: string[] = JSON.parse(e.dataTransfer?.getData(MOVE_TYPE) || "[]");
      if (!source.regroup || !ids.length) return;
      e.preventDefault();
      e.stopPropagation(); // not the page's file drop
      dropOn = null;
      try { await source.regroup(items.filter((i) => ids.includes(i.id)), name); }
      catch (err) { toast("Not moved", errText(err), "error"); }
      await load();
    },
  });

  // several picked, as in a file manager: a drag draws a rectangle (lib/marquee.ts), Ctrl-click adds or takes one,
  // Shift-click a run from the last one clicked, Ctrl+A all shown, Esc none
  let picked = $state<string[]>([]);
  let anchor: string | null = null;
  const pickedSet = $derived(new Set(picked));
  const pickedItems = $derived(sorted.filter((i) => pickedSet.has(i.id)));
  const isPicked = (i: LibraryItem) => (picked.length > 1 ? pickedSet.has(i.id) : sheet?.id === i.id);
  function click(e: MouseEvent, i: LibraryItem) {
    // on a phone a tap on the cover opens it (the most common thing, one tap); on its words, the card. Never with a
    // mouse: in a narrow column of a note a click picks, as in the wide page (a double click opens)
    if (narrow && matchMedia("(pointer: coarse)").matches && source.open && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.target as HTMLElement).closest(".wrap")) { source.open(i); return; }
    if (e.ctrlKey || e.metaKey) {
      const base = picked.length ? picked : sel ? [sel.id] : [];
      picked = base.includes(i.id) ? base.filter((x) => x !== i.id) : [...base, i.id];
    } else if (e.shiftKey && anchor) {
      const a = sorted.findIndex((x) => x.id === anchor), b = sorted.indexOf(i);
      picked = a < 0 ? [i.id] : sorted.slice(Math.min(a, b), Math.max(a, b) + 1).map((x) => x.id);
    } else picked = [i.id];
    if (!e.shiftKey) anchor = i.id;
    selId = i.id;
  }
  /** A right-click on an item: what its panel offers (open, its shelf, its actions), then what any file has. The item
   *  is picked first, as a click picks it; an item among several picked keeps them, its menu is theirs (`many`). */
  async function menu(e: MouseEvent, i: LibraryItem) {
    if (typeof atlas.shell.popMenu !== "function") return; // an app before API v34: its own file menu
    if (picked.length > 1 && pickedSet.has(i.id)) {
      atlas.shell.popMenu(e, manyActions.map((a) => ({ label: a.label, icon: a.icon, danger: a.danger, disabled: a.disabled, run: () => act(a) })));
      return;
    }
    picked = [i.id]; anchor = i.id; selId = i.id;
    const d = source.detail(i);
    // the menu opens while the event is dispatched; a source that answers later gets the file's rows only
    const now = d instanceof Promise ? null : d;
    const rows: ({ label: string; icon?: string; danger?: boolean; disabled?: boolean; detail?: string; run: () => unknown } | null)[] = [];
    // the source's Open leads unless the panel has a first action of its own (References' Read)
    if (source.open && !now?.actions.some((a) => a.primary)) rows.push({ label: "Open", icon: "book-open", run: () => source.open!(i) });
    if (now) {
      const row = (a: LibraryAction) => ({ label: "confirm" in a ? `${a.label.replace(/…$/, "")}…` : a.label, icon: a.icon, danger: a.danger, disabled: a.disabled, run: () => act(a) });
      // the panel's buttons, its shelf, then the seldom-used ones, a delete last
      rows.push(...now.actions.filter((a) => !a.more && !a.danger).map(row));
      if (now.choice) {
        rows.push(null);
        for (const o of now.choice.options) rows.push({ label: `${o.on ? "✓ " : ""}${o.label}`, detail: now.choice.label, disabled: o.on, run: () => run(o.run) });
      }
      rows.push(null, ...now.actions.filter((a) => a.more && !a.danger).map(row));
      rows.push(null, ...now.actions.filter((a) => a.danger).map(row));
    }
    atlas.shell.popMenu(e, rows.map((r) => r && { ...r, run: async () => { await r.run(); } }), { path: i.note, openLabel: source.open ? "Open its note" : "Open" });
  }
  /** The panel's "⋯": the seldom-used actions as a menu under the button. */
  function moreMenu(e: MouseEvent, more: LibraryAction[]) {
    if (typeof atlas.shell.popMenu !== "function") return;
    atlas.shell.popMenu(e, more.map((a) => ({ label: a.label, icon: a.icon, danger: a.danger, disabled: a.disabled, run: async () => { await act(a); } })));
  }
  let before: string[] = [];
  function dragPick(ids: string[], add: boolean) {
    if (!add) before = [];
    else if (!before.length) before = picked;
    picked = [...new Set([...before, ...ids])];
    if (ids.length) selId = ids.at(-1)!;
  }
  const manyActions = $derived.by((): LibraryAction[] => {
    const its = pickedItems;
    if (its.length < 2) return [];
    const open = source.open;
    return [...(open ? [{ label: `Open ${its.length}`, icon: "folder-open" as const, primary: true, run: () => { for (const i of its.slice(0, 20)) open(i); } }] : []), ...(source.many?.(its) ?? [])];
  });

  function move(d: number) {
    if (!sorted.length) return;
    const i = Math.max(0, Math.min(sorted.length - 1, (sel ? sorted.indexOf(sel) : -1) + d));
    selId = sorted[i].id;
    picked = [selId];
    anchor = selId;
    // a row that held the focus hands it on: the ring and the selection stay one row
    const had = !!list?.contains(document.activeElement);
    requestAnimationFrame(() => { const el = list?.querySelector<HTMLElement>(".row.sel, .card.sel, .trow.sel"); el?.scrollIntoView({ block: "nearest" }); if (had) el?.focus(); });
  }
  function onKey(e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest("input, select, textarea")) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") { e.preventDefault(); picked = sorted.map((i) => i.id); return; }
    if (e.key === "Escape" && picked.length > 1) { e.preventDefault(); picked = sel ? [sel.id] : []; return; }
    if (e.ctrlKey || superOf(e) || e.altKey) return;
    const k = e.key;
    if (k === "ArrowDown" || k === "j" || (layout === "covers" && k === "ArrowRight")) move(1);
    else if (k === "ArrowUp" || k === "k" || (layout === "covers" && k === "ArrowLeft")) move(-1);
    else if (k === "Enter" && sel && source.open) source.open(sel);
    else if (sel && source.keys?.[k]) source.keys[k](sel);
    else return;
    e.preventDefault();
  }

  /** The app's "Linked mentions" of `path`, as under a note. */
  function backlinks(host: HTMLElement, path: string) {
    const off = atlas.mountBlock(host, { type: "backlinks", path, open: true });
    return { destroy: off };
  }

  $effect(() => { place.set(source.id, { scope, tab, q, selId, sortId, layout, density, table, scroll: untrack(() => place.get(source.id)?.scroll ?? 0) }); });
  const keepScroll = () => { const p = place.get(source.id); if (p && list) p.scroll = list.scrollTop; };

  onMount(() => {
    // the list's scroll back where it was once the items are drawn (the seen ones are, at once)
    const at = place.get(source.id)?.scroll ?? 0;
    if (was?.reveal) requestAnimationFrame(() => list?.querySelector(".row.sel, .card.sel, .trow.sel")?.scrollIntoView({ block: "center" }));
    else if (at && list) requestAnimationFrame(() => { list.scrollTop = at; });
    list?.addEventListener("scroll", keepScroll, { passive: true });
    void load();
    void source.tools?.().then((t) => (tools = t), () => {});
    let t: ReturnType<typeof setTimeout> | undefined;
    // a burst of changes (a sync filing notes) reloads once it pauses
    const off = source.watch?.(() => { clearTimeout(t); t = setTimeout(load, 1200); });
    return () => { off?.(); clearTimeout(t); list?.removeEventListener("scroll", keepScroll); };
  });
</script>

{#snippet button(a: LibraryAction)}
  <button class="btn" class:primary={a.primary} class:danger={a.danger} disabled={a.disabled} title={a.title} onclick={() => void act(a)}>
    {#if a.icon}<Icon name={a.icon} size={14} />{/if} {a.label}
  </button>
{/snippet}

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<div class="library" class:dragging class:narrow bind:clientWidth={width} tabindex="0" onkeydown={onKey} role="application" aria-label={source.title} data-source={source.id}
  ondragover={(e) => { if (source.drop && e.dataTransfer?.types.includes("Files")) { e.preventDefault(); dragging = true; } }}
  ondragleave={(e) => { if (e.currentTarget === e.target) dragging = false; }} ondrop={drop}>
  {#if dragging && source.drop}<div class="drop-hint">{source.drop.hint}</div>{/if}
  <header>
    <h1><Icon name={source.icon} size={18} /> {source.title} <span class="count">{shown.length === items.length ? items.length : `${shown.length} / ${items.length}`}</span></h1>
    <input class="search" placeholder={source.search} bind:value={q} spellcheck="false" />
    {#if source.sorts.length > 1}
      <Select value={sortId} label="Sort by" onchange={(v) => (sortId = v)} options={source.sorts.map((s) => ({ value: s.id, label: `Sort: ${s.label}` }))} />
    {/if}
    {#if source.layouts.length > 1}
      <div class="atlas-seg" role="radiogroup" aria-label="Layout">
        {#each source.layouts as l (l)}<button role="radio" aria-checked={layout === l} class:on={layout === l} onclick={() => (layout = l)}>{l === "covers" ? "Covers" : l === "table" ? "Table" : "List"}</button>{/each}
      </div>
    {/if}
    {#if layout === "table" && allCols.length > 1}
      <button class="btn" title="Row height" aria-label="Row height" onclick={() => (density = density === "compact" ? "comfortable" : "compact")}><Icon name={density === "compact" ? "rows" : "menu"} size={14} /> {density === "compact" ? "Compact" : "Cozy"}</button>
      <button class="btn" title="Choose columns" aria-haspopup="menu" onclick={(e) => (colsMenuAt = colsMenuAt ? null : { x: e.clientX, y: e.currentTarget.getBoundingClientRect().bottom + 4 })}><Icon name="columns" size={14} /> Columns</button>
    {/if}
    <!-- each service's own app, in its own tab (a server folder in the explorer, Suwayomi, Audiobookshelf); its button is
         on its "From" heading when there is one -->
    {#each (source.homes ?? []).filter((h) => !sorted.some((i) => fromOf(i) === h.from)) as h (h.from)}
      <button class="btn home" title="Open {h.from} in its own tab: what is there, yours or not" onclick={() => void run(h.run)}><Icon name="server" size={14} /> {h.label} <Icon name="external-link" size={12} /></button>
    {/each}
    {#if source.add}
      <form class="add" onsubmit={(e) => { e.preventDefault(); void add(); }}>
        <input placeholder={source.add.placeholder} bind:value={addText} spellcheck="false" disabled={adding} />
        <button class="btn primary" disabled={!addText.trim() || adding}>{adding ? source.add.busy : "Add"}</button>
      </form>
    {/if}
    {#each tools as a (a.label)}{@render button(a)}{/each}
  </header>
  {#if colsMenuAt}
    <button class="scrim bare" aria-label="Close" onclick={() => (colsMenuAt = null)}></button>
    <div class="cols-menu" style:left="{colsMenuAt.x}px" style:top="{colsMenuAt.y}px" role="menu">
      <div class="cols-head">Columns</div>
      {#each allCols.slice(1) as c (c.key)}
        <label class="cols-row"><input type="checkbox" checked={table.shown.includes(c.key)} onchange={() => toggleCol(c.key)} /> {c.label}</label>
      {/each}
    </div>
  {/if}
  {#if tabCounts.length > 1}
    <div class="types" role="toolbar" aria-label="Type">
      <button class="chip" class:on={!tab} onclick={() => (tab = null)}>All <span class="c">{items.length}</span></button>
      {#each tabCounts as t (t.id)}<button class="chip" class:on={tab === t.id} aria-pressed={tab === t.id} onclick={() => (tab = tab === t.id ? null : t.id)}>{t.title} <span class="c">{t.n}</span></button>{/each}
    </div>
  {/if}
  {#if error}<p class="muted pad">{source.setup ? source.empty : error}{#if source.setup} <button class="btn primary" onclick={() => void run(async () => { await source.setup?.run(); await load(); })}>{source.setup.label}</button>{/if}</p>{/if}
  {#if continuing.length}
    <section class="continue" aria-label="Continue">
      <h4>Continue</h4>
      <div class="strip">
        {#each continuing as i (i.id)}
          <button class="go" onclick={() => openItem(i)} title={source.open ? `Open ${i.title}` : i.title}>
            <LibraryCover {atlas} cover={i.cover} title={i.title} />
            <span class="t">{@html richTitle(i.title)}</span>
            {#if i.progress}<span class="bar" style:--p={i.progress} aria-label="{Math.round(i.progress * 100)} %"></span>{/if}
          </button>
        {/each}
      </div>
    </section>
  {/if}
  <div class="body" class:bare={!groups.length && !tags.length}>
    {#if groups.length || tags.length}
      <nav class="side" aria-label={source.groupsTitle ?? "Groups"}>
        <button class="item" class:on={isScope("all")} onclick={() => (scope = { kind: "all" })}><Icon name={source.icon} size={14} /><span class="n">All {source.noun}</span><span class="c">{items.length}</span></button>
        {#if groups.length}
          <h4>{source.groupsTitle ?? "Groups"}</h4>
          {#if isTree}
            {#each treeRows as r (r.path)}
              <div class="tree-row" style:padding-left="{r.depth * 12}px">
                {#if r.kids}<button class="twisty" aria-label={openSet.has(r.path) ? `Close ${r.name}` : `Open ${r.name}`} aria-expanded={openSet.has(r.path)} onclick={() => toggle(r.path)}><Icon name={openSet.has(r.path) ? "chevron-down" : "chevron"} size={12} /></button>{:else}<span class="twisty"></span>{/if}
                <button class="item" class:on={isScope("group", r.path)} onclick={() => (scope = { kind: "group", name: r.path })} ondblclick={() => r.kids && toggle(r.path)} title={r.path}><Icon name={openSet.has(r.path) && r.kids ? "folder-open" : "folder"} size={14} /><span class="n">{r.name}</span><span class="c">{r.count}</span></button>
              </div>
            {/each}
          {:else}
            {#each groups as [name, c] (name)}
              <button class="item" class:on={isScope("group", name)} class:drop={dropOn === name} onclick={() => (scope = { kind: "group", name })} title={name} {...groupDrop(name)}><Icon name="folder" size={14} /><span class="n">{name}</span><span class="c">{c}</span></button>
            {/each}
          {/if}
        {/if}
        {#if tags.length}
          <button class="h4" onclick={() => (tagsOpen = !tagsOpen)} aria-expanded={tagsOpen}><Icon name={tagsOpen ? "chevron-down" : "chevron"} size={12} />Tags <span class="c">{tags.length}</span></button>
          {#if tagsOpen || scope.kind === "tag"}
            {#each tags as [name, c] (name)}
              {#if tagsOpen || isScope("tag", name)}
                <button class="item tagitem" class:on={isScope("tag", name)} onclick={() => (scope = { kind: "tag", name })} title={name}><span class="hash">#</span><span class="n">{name}</span><span class="c">{c}</span></button>
              {/if}
            {/each}
          {/if}
        {/if}
      </nav>
    {/if}
    <div class="list" class:covers={layout === "covers"} class:table={layout === "table"} class:compact={density === "compact"} class:empty-list={!items.length} bind:this={list} use:marquee={{ pick: dragPick }}
      style={layout === "table" ? `--cols: minmax(0, 1fr) ${shownCols.slice(1).map((c) => colWidth(c.key, 120) + "px").join(" ")}` : undefined}>
      {#if layout === "table" && items.length}
        <div class="thead">
          {#each shownCols as c, ci (c.key)}
            <button class="th" class:num={c.align === "right"} role="columnheader" aria-sort={table.by === c.key ? (table.desc ? "descending" : "ascending") : "none"} onclick={() => sortByCol(c.key)}>
              <span class="th-t">{ci === 0 ? source.noun.replace(/^./, (m) => m.toUpperCase()) : c.label}</span>
              {#if table.by === c.key}<Icon name={table.desc ? "chevron-down" : "chevron-up"} size={12} />{/if}
              <!-- svelte-ignore a11y_no_static_element_interactions, a11y_no_noninteractive_element_interactions -->
              {#if ci < shownCols.length - 1}<span class="th-grip" onpointerdown={(e) => startResize(e, c.key)} onpointermove={onResize} onpointerup={endResize} role="separator" aria-label="Resize {c.label}"></span>{/if}
            </button>
          {/each}
        </div>
      {/if}
      {#each sorted as i, n (i.id)}
        {#if fromOf(i) && fromOf(i) !== fromOf(sorted[n - 1])}
          {@const home = homeOf(fromOf(i))}
          <div class="from-head" role="heading" aria-level="3">
            <Icon name="server" size={14} /><span class="fh">From {fromOf(i)}</span>
            <span class="fc">{sorted.filter((x) => fromOf(x) === fromOf(i)).length}</span>
            {#if home}<button class="btn from-home" onclick={() => void run(home.run)}>{home.label} <Icon name="external-link" size={12} /></button>{/if}
          </div>
        {/if}
        {#if layout === "covers"}
          <button class="card" class:sel={isPicked(i)} data-pick={i.id} draggable={source.regroup ? "true" : undefined} ondragstart={(e) => dragItem(e, i)} onclick={(e) => click(e, i)} ondblclick={() => source.open?.(i)} oncontextmenu={(e) => void menu(e, i)} title={i.sub}>
            <LibraryCover {atlas} cover={i.cover} title={i.title} />
            {#if i.progress}<span class="bar" style:--p={i.progress} aria-label="{Math.round(i.progress * 100)} %"></span>{/if}
            <span class="t">{@html richTitle(i.title)}</span>
            {#if i.sub}<span class="m">{i.sub}</span>{/if}
          </button>
        {:else if layout === "table"}
          <button class="trow" class:sel={isPicked(i)} data-pick={i.id} draggable={source.regroup ? "true" : undefined} ondragstart={(e) => dragItem(e, i)} onclick={(e) => click(e, i)} ondblclick={() => source.open?.(i)} oncontextmenu={(e) => void menu(e, i)}>
            {#each shownCols as c, ci (c.key)}
              {#if ci === 0}
                {@const glyph = c.icon?.(i)}
                <span class="td t">{#if glyph}<Icon name={glyph} size={13} />{/if}<span class="td-tt">{@html richTitle(i.title)}</span></span>
              {:else}
                <span class="td" class:num={c.align === "right"} title={c.value(i)}>{c.value(i)}</span>
              {/if}
            {/each}
          </button>
        {:else}
          <button class="row" class:sel={isPicked(i)} data-pick={i.id} draggable={source.regroup ? "true" : undefined} ondragstart={(e) => dragItem(e, i)} onclick={(e) => click(e, i)} ondblclick={() => source.open?.(i)} oncontextmenu={(e) => void menu(e, i)}>
            <span class="t">{@html richTitle(i.title)}</span>
            {#if i.sub}<span class="m">{i.sub}</span>{/if}
            {#if i.flags?.length}<span class="flags">{#each i.flags as f (f.label)}<span class="flag" class:red={f.tone === "red"}>{f.label}</span>{/each}</span>{/if}
            {#if i.progress}<span class="bar" style:--p={i.progress} aria-label="{Math.round(i.progress * 100)} %"></span>{/if}
          </button>
        {/if}
      {:else}
        <p class="muted pad none">{items.length ? "Nothing matches." : source.empty}{#if !items.length && source.setup} <button class="btn primary" onclick={() => void run(async () => { await source.setup?.run(); await load(); })}>{source.setup.label}</button>{/if}</p>
      {/each}
    </div>
    {#if pickedItems.length > 1}
      <aside class="detail many" aria-label="Picked">
        <div class="kind">{pickedItems.length} {source.noun} picked</div>
        <ul class="picked">{#each pickedItems.slice(0, 12) as i (i.id)}<li>{@html richTitle(i.title)}</li>{/each}{#if pickedItems.length > 12}<li class="muted">and {pickedItems.length - 12} more</li>{/if}</ul>
        <div class="actions">{#each manyActions as a (a.label)}{@render button(a)}{/each}<button class="btn" onclick={() => (picked = sel ? [sel.id] : [])}>Clear</button></div>
      </aside>
    {:else if sheet && detail}
      {#if narrow}<button class="scrim" aria-label="Close" onclick={() => (selId = null)}></button>{/if}
      <aside class="detail">
        {#if narrow}<button class="close icon-btn" aria-label="Close" title="Close" onclick={() => (selId = null)}><Icon name="close" size={16} /></button>{/if}
        {#if form}
          <form class="edit" onsubmit={(e) => { e.preventDefault(); void save(); }} onkeydown={(e) => { if (e.key === "Escape") { e.stopPropagation(); form = null; } }}>
            {#each form.def.fields as f (f.key)}
              <label class:half={f.half}>{f.label}{#if f.hint} <span class="hint">{f.hint}</span>{/if}
                {#if f.rows}<textarea rows={f.rows} bind:value={form.values[f.key]}></textarea>{:else}<input bind:value={form.values[f.key]} />{/if}
              </label>
            {/each}
            <div class="actions"><button class="btn primary">Save</button><button type="button" class="btn" onclick={() => (form = null)}>Cancel</button></div>
          </form>
        {/if}
        <!-- the seldom-used actions: "⋯" in the card's corner (at the end of the buttons it wrapped onto a row of its own) -->
        {#if detail.actions.some((a) => a.more)}
          {@const more = detail.actions.filter((a) => a.more)}
          <button class="btn more-corner" title="More: {more.map((a) => a.label).join(', ')}" aria-label="More" onclick={(e) => moreMenu(e, more)}><Icon name="more" size={14} /></button>
        {/if}
        {#if detail.kind}<div class="kind">{detail.kind}</div>{/if}
        <h2>{@html richTitle(detail.title)}</h2>
        {#each detail.lines ?? [] as l, n (n)}<p class={l.muted ? "venue" : "authors"}>{l.text}</p>{/each}
        <!-- what the person made of it comes before what the services say -->
        {#if detail.rating}{@const r = detail.rating}<div class="rate"><Stars value={r.value} set={(n) => run(() => r.set(n))} />{#if r.value}<span class="muted">{r.value}</span>{/if}</div>{/if}
        {#if detail.notes?.title}<h3>{detail.notes.title}</h3><p class="abstract own">{detail.notes.text}</p>{/if}
        <div class="actions">
          {#each detail.actions.filter((a) => !a.more) as a (a.label)}{@render button(a)}{/each}
        </div>
        <!-- under the buttons: its picture (a paper's first page, a book's cover) beside its fields, whatever the layout -->
        {#if sel.cover || detail.fields?.length}
          <div class="facts" class:pic={!!sel.cover}>
            {#if sel.cover}<div class="facts-pic">{#key sel.id}<LibraryCover {atlas} cover={sel.cover} title={sel.title} big />{/key}</div>{/if}
            {#if detail.fields?.length}<dl>{#each detail.fields as [k, v], n (n)}<dt>{k}</dt><dd>{v}</dd>{/each}</dl>{/if}
          </div>
        {/if}
        {#if detail.choice}
          <div class="choice" role="radiogroup" aria-label={detail.choice.label}>
            <span>{detail.choice.label}</span>
            {#each detail.choice.options as o (o.label)}<button class="chip" role="radio" aria-checked={o.on} class:on={o.on} onclick={() => void run(o.run)}>{o.label}</button>{/each}
          </div>
        {/if}
        {#if detail.links?.length}
          <div class="links">{#each detail.links as l, n (n)}<a href={l.url} target="_blank" rel="noreferrer"><Icon name="link" size={13} /> {l.label}</a>{/each}</div>
        {/if}
        {#if sel.groups?.length || sel.tags?.length}
          <div class="tags">
            {#each sel.groups ?? [] as name, n (n)}<button class="tag coll" onclick={() => (scope = { kind: "group", name })}><Icon name="folder" size={12} />{name}</button>{/each}
            {#each sel.tags ?? [] as name, n (n)}<button class="tag" onclick={() => (scope = { kind: "tag", name })}>#{name}</button>{/each}
          </div>
        {/if}
        {#if detail.body}<h3>{detail.body.title}</h3><p class="abstract">{detail.body.text}</p>{/if}
        <!-- what the person wrote about it: the first lines of its note, the way to the rest -->
        {#if detail.notes && !detail.notes.title}<h3>Your notes</h3><p class="abstract own">{detail.notes.text}</p><button class="atlas-btn more-notes" onclick={() => detail?.notes?.open()}>Open the notes</button>{/if}
        <!-- the links to it, as under a note (the app's backlinks block) -->
        {#if sel.note}<div class="links-bar">{#key sel.note}<div use:backlinks={sel.note}></div>{/key}</div>{/if}
      </aside>
    {:else if !narrow && items.length}
      <!-- the detail's column says what goes there, rather than standing blank -->
      <aside class="detail none" aria-label="Details"><p>Pick one of the {source.noun} to see it here.<span class="keys-only"><br />↑ ↓ move, Enter opens.</span></p></aside>
    {/if}
  </div>
</div>


<style>
  .types { display: flex; gap: 6px; flex-wrap: wrap; padding: 0 16px 10px; }
  .chip { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid var(--border); color: var(--text-muted); font-size: calc(12.5px * var(--ui-scale, 1)); }
  .chip:hover { background: var(--bg-hover); color: var(--text); }
  .chip.on { background: var(--accent-soft); border-color: color-mix(in srgb, var(--accent) 45%, transparent); color: var(--accent); }
  .chip .c { color: var(--text-faint); font-variant-numeric: tabular-nums; }
  .library { height: 100%; display: flex; flex-direction: column; background: var(--bg); outline: none; position: relative; }
  .library.dragging { box-shadow: inset 0 0 0 2px var(--accent); }
  .drop-hint { position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; pointer-events: none;
    background: color-mix(in srgb, var(--bg) 70%, transparent); color: var(--accent); font-size: calc(16px * var(--ui-scale, 1)); font-weight: 600; }
  header { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; padding: 12px 16px; border-bottom: 1px solid var(--border); }
  h1 { display: inline-flex; gap: 8px; align-items: center; margin: 0 8px 0 0; font-size: calc(17px * var(--ui-scale, 1)); color: var(--heading); }
  .count { font-size: .7em; font-weight: 500; color: var(--text-faint); }
  input { font: inherit; font-size: calc(13px * var(--ui-scale, 1)); color: var(--text); background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); padding: 5px 9px; }
  input:focus { outline: none; border-color: var(--accent); }
  .search { flex: 1; min-width: 220px; }
  .add { display: flex; gap: 6px; }
  .add input { width: 270px; } /* the placeholder whole (clipped text is a bug) */
  .btn { display: inline-flex; gap: 6px; align-items: center; border: 1px solid var(--border-strong); }
  .btn:hover:not(:disabled) { background: var(--bg-hover); }
  .btn:disabled { opacity: .45; cursor: default; }
  .btn.danger { color: var(--red); }
  .edit { display: grid; grid-template-columns: 1fr 2fr; gap: 8px; margin: 0 0 14px; padding: 12px; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--bg-alt); }
  .edit label { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 3px; color: var(--text-muted); font-size: calc(12px * var(--ui-scale, 1)); }
  .edit label.half { grid-column: auto; }
  .edit .actions { grid-column: 1 / -1; }
  .edit textarea { font: inherit; font-size: calc(13px * var(--ui-scale, 1)); color: var(--text); background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); padding: 5px 9px; resize: vertical; }
  .hint { color: var(--text-faint); font-weight: 400; }
  .body { flex: 1; min-height: 0; display: grid; grid-template-columns: 210px minmax(300px, 1.15fr) minmax(280px, 1fr); }
  .body.bare { grid-template-columns: minmax(300px, 1.4fr) minmax(280px, 1fr); }
  .list.empty-list { grid-column: span 2; } /* nothing to list: its words get the detail's column too */
  .detail.none { display: grid; place-content: center; text-align: center; color: var(--text-faint); }
  .side { overflow: auto; border-right: 1px solid var(--border); padding: 8px 6px; background: var(--bg-alt); display: flex; flex-direction: column; gap: 1px; }
  .side h4, .side .h4 { display: flex; align-items: center; gap: 4px; margin: 12px 8px 4px; padding: 0; font-size: calc(10.5px * var(--ui-scale, 1)); font-weight: 600; text-transform: uppercase; letter-spacing: .07em; color: var(--text-muted); text-align: left; }
  .side .h4:hover { color: var(--text); }
  .item { display: flex; align-items: center; gap: 7px; width: 100%; padding: 4px 8px; border-radius: var(--radius-sm); color: var(--text); text-align: left; font-size: calc(12.5px * var(--ui-scale, 1)); }
  .item:hover { background: var(--bg-hover); }
  .item.on { background: var(--accent-soft); color: var(--heading); box-shadow: inset 2px 0 0 var(--accent); }
  .item.drop { outline: 2px dashed var(--accent); outline-offset: -2px; background: var(--accent-soft); }
  .item .n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .c { color: var(--text-faint); font-size: .85em; font-variant-numeric: tabular-nums; }
  .hash { color: var(--text-faint); width: 14px; text-align: center; }
  .tagitem { color: var(--text-muted); }
  .tag.coll { display: inline-flex; gap: 4px; align-items: center; color: var(--text); }
  .list { overflow: hidden auto; /* the grid wraps: a horizontal offset only ever hid the first column */ border-right: 1px solid var(--border); padding: 6px; position: relative; user-select: none; -webkit-user-select: none; }
  .list :global(.marquee) { position: absolute; z-index: 2; pointer-events: none; border: 1px solid var(--accent); background: color-mix(in srgb, var(--accent) 12%, transparent); border-radius: 2px; }
  .tree-row { display: flex; align-items: center; min-width: 0; }
  .tree-row .item { flex: 1; min-width: 0; }
  .twisty { flex: none; width: 16px; height: 22px; display: grid; place-items: center; color: var(--text-faint); padding: 0; }
  .twisty:hover { color: var(--text); }
  .picked { margin: 8px 0 12px; padding-left: 18px; font-size: .9em; color: var(--text-muted); }
  .picked li { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .list.covers { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 16px 14px; align-content: start; padding: 14px; }
  /* a service's things, apart from the vault's: a band across the list with the way into the service's own app */
  .from-head { grid-column: 1 / -1; display: flex; align-items: center; gap: 8px; margin: 14px 0 2px; padding: 8px 10px; border-radius: var(--radius-sm);
    background: var(--bg-alt); border: 1px solid var(--border); color: var(--text-muted); font-size: calc(12px * var(--ui-scale, 1)); }
  .from-head:first-child { margin-top: 0; }
  .from-head .fh { font-weight: 600; letter-spacing: .02em; color: var(--heading); }
  .from-head .fc { color: var(--text-faint); font-variant-numeric: tabular-nums; }
  .home { display: inline-flex; align-items: center; gap: 6px; }
  .from-home { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; }
  .mine-none { grid-column: 1 / -1; margin: 4px 2px 0; color: var(--text-muted); }
  .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 10px; width: 100%; text-align: left; padding: 8px 10px; border-radius: var(--radius-sm); }
  .row:hover { background: var(--bg-hover); }
  .row.sel { background: var(--accent-soft); box-shadow: inset 2px 0 0 var(--accent); }
  .card { display: flex; flex-direction: column; gap: 4px; text-align: left; padding: 4px; border-radius: var(--radius-sm); min-width: 0; }
  /* a library of thousands: items out of view are not laid out or painted (still in the page, for the marquee and keys) */
  .row { content-visibility: auto; contain-intrinsic-size: auto 52px; }
  /* never a card: its height (a cover's 2:3 at the column's width, then two lines) is not one number, and WebKit kept
     the guessed one for cards laid out again after the pane came back (titles drawn over the covers); covers already
     load only near the view (LibraryCover) */
  .card:hover { background: var(--bg-hover); }
  .card.sel { background: var(--accent-soft); box-shadow: 0 0 0 2px var(--accent); }
  .card .t { font-size: .92em; white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; }
  .card .m { font-size: .8em; }
  .t { grid-column: 1; color: var(--heading); font-weight: 550; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .m { grid-column: 1; color: var(--text-muted); font-size: .9em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* how far along: a thin bar, the done part in the accent */
  .bar { display: block; height: 3px; border-radius: 2px; background: linear-gradient(to right, var(--accent) calc(var(--p) * 100%), var(--border) 0); }
  .row .bar { grid-column: 1 / -1; margin-top: 3px; }
  .continue { flex: none; padding: 8px 16px 10px; border-bottom: 1px solid var(--border); }
  .continue h4 { margin: 0 0 6px; font-size: calc(10.5px * var(--ui-scale, 1)); font-weight: 600; text-transform: uppercase; letter-spacing: .07em; color: var(--text-muted); }
  .strip { display: flex; gap: 12px; overflow-x: auto; scrollbar-width: thin; padding-bottom: 2px; }
  .go { flex: none; width: 104px; display: flex; flex-direction: column; gap: 4px; padding: 3px; border-radius: var(--radius-sm); text-align: left; }
  .go:hover { background: var(--bg-hover); }
  .go .t { font-size: .82em; font-weight: 500; white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; }
  .narrow .continue { padding: 6px 12px 8px; }
  .flags { grid-column: 2; grid-row: 1 / span 2; display: flex; gap: 4px; align-items: center; }
  .flag { font-size: calc(11px * var(--ui-scale, 1)); padding: 1px 6px; border-radius: 999px; background: var(--bg-hover); color: var(--text-muted); }
  .flag.red { color: var(--red); background: color-mix(in srgb, var(--red) 14%, transparent); }
  /* a column; the linked mentions follow the item (at the bottom of a short card they stood apart, the column blank) */
  .detail { overflow: auto; padding: 18px 22px 40px; display: flex; flex-direction: column; container-type: inline-size; }
  .detail > :global(*) { flex-shrink: 0; }
  .facts { display: grid; gap: 14px; margin: 8px 0 4px; }
  /* the picture a fixed, modest width: the fields get the rest (beside a 42 % picture they broke letter by letter) */
  .facts.pic { grid-template-columns: 120px minmax(0, 1fr); align-items: start; }
  .facts-pic :global(.cover.big) { width: 120px; }
  .facts-pic :global(.cover.big) { max-height: 240px; margin: 0; }
  .facts dl { margin: 0; }
  .narrow .facts.pic { grid-template-columns: 96px minmax(0, 1fr); }
  /* a narrow panel (the usual ~300 px column): the picture on its own line, the fields the panel's whole width —
     beside it the values broke inside words */
  @container (max-width: 460px) {
    .facts.pic { grid-template-columns: minmax(0, 1fr); }
    .facts-pic :global(.cover.big) { width: auto; max-width: 140px; max-height: 190px; }
  }
  /* the mentions follow the item, open (an item's panel is where they matter), never pinned under an empty column */
  .links-bar { margin: 22px -22px 0; padding-top: 4px; display: flex; flex-direction: column; }
  /* folded, the bar alone would stand mid-column over blank space: it goes to the column's foot instead; open, the
     mentions follow the item and take the rest of the column (no third of it, as under a note) */
  .links-bar:has(:global(.backlinks:not(.open))) { margin-top: auto; }
  .links-bar :global(.backlinks.open) { max-height: none; }
  .rate { display: flex; align-items: center; gap: 8px; margin: 6px 0 4px; }
  .abstract.own { white-space: pre-line; }
  .more-notes { align-self: flex-start; margin-top: 4px; }
  .kind { text-transform: uppercase; letter-spacing: .07em; font-size: calc(11px * var(--ui-scale, 1)); color: var(--text-faint); }
  h2 { margin: 4px 0 6px; font-size: calc(19px * var(--ui-scale, 1)); color: var(--heading); line-height: 1.3; }
  .authors { margin: 0; color: var(--text); }
  .venue { margin: 2px 0 0; color: var(--text-muted); font-style: italic; }
  dl { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 3px 12px; font-size: .9em; margin: 10px 0; }
  dt { color: var(--text-faint); }
  dd { margin: 0; overflow-wrap: anywhere; }
  .actions { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0 8px; }
  /* in the card's corner, beside its kind line (the card is a column of rows: a float has no say in it) */
  .more-corner { align-self: flex-end; margin: -4px 0 -24px 8px; padding: 0 8px; z-index: 1; }
  .choice { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 4px 0 10px; }
  .choice span { color: var(--text-faint); font-size: .85em; margin-right: 2px; }
  .links { display: flex; flex-wrap: wrap; gap: 14px; margin: 6px 0; }
  .links a { display: inline-flex; gap: 5px; align-items: center; color: var(--link, var(--accent)); text-decoration: none; font-size: .92em; }
  .links a:hover { text-decoration: underline; }
  .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
  .tag { font-size: calc(11.5px * var(--ui-scale, 1)); padding: 2px 9px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--text-muted); }
  .tag:hover { color: var(--text); border-color: var(--accent); }
  h3 { margin: 18px 0 6px; font-size: calc(11px * var(--ui-scale, 1)); text-transform: uppercase; letter-spacing: .07em; color: var(--text-muted); }
  .abstract { margin: 0; line-height: 1.6; color: var(--text); }
  .pad { padding: 12px 16px; }
  /* the covers are a grid: the "nothing here" line spans all its columns (on a phone it sat in one, a word a line) */
  .list .none { grid-column: 1 / -1; } /* only the list's: the detail's empty column must stay in its own column */

  /* narrow: one column; groups as a row of chips; the card as a sheet over the list */
  .narrow header { padding: 10px 12px; gap: 8px; }
  .narrow .search { flex: 1 1 100%; min-width: 0; order: 1; }
  .narrow .add { flex: 1 1 100%; order: 2; }
  .narrow .add input { flex: 1; width: auto; min-width: 0; }
  .narrow .types { padding: 0 12px 8px; flex-wrap: nowrap; overflow-x: auto; }
  .narrow .body, .narrow .body.bare { display: flex; flex-direction: column; }
  .narrow .side { flex: none; flex-direction: row; align-items: center; gap: 6px; overflow-x: auto; overflow-y: hidden; border-right: 0; border-bottom: 1px solid var(--border); padding: 6px 12px; }
  .narrow .side h4, .narrow .side .h4 { margin: 0 2px 0 6px; flex: none; }
  .narrow .side .item { width: auto; flex: none; max-width: 70vw; padding: 5px 10px; border-radius: 999px; border: 1px solid var(--border); }
  .narrow .side .item.on { box-shadow: none; border-color: color-mix(in srgb, var(--accent) 45%, transparent); }
  .narrow .list { flex: 1; border-right: 0; }
  .narrow .list.covers { grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 12px 10px; padding: 10px 12px; }
  .scrim { position: absolute; inset: 0; z-index: 6; background: var(--scrim); border: 0; padding: 0; cursor: default; }
  .narrow .detail { position: absolute; left: 0; right: 0; bottom: 0; z-index: 7; max-height: 80%; padding: 18px 16px calc(24px + env(safe-area-inset-bottom, 0px));
    background: var(--bg-elev); border-top: 1px solid var(--border-strong); border-radius: 14px 14px 0 0; box-shadow: var(--shadow-pop); }
  /* a thin pane under a mouse is no phone: the page stays in reach above the sheet */
  @media not all and (pointer: coarse) {
    .narrow .body .scrim { display: none; }
    .narrow .detail { max-height: 55%; }
  }
  .narrow .detail :global(.cover.big) { max-height: 180px; }
  /* stays at the sheet's top right while its card scrolls */
  .close { position: sticky; top: 0; float: right; z-index: 1; margin: -8px -6px 0 8px; width: 36px; height: 36px; display: grid; place-items: center; border-radius: 50%; background: var(--bg-hover); }

  /* ---- table layout: sortable, resizable columns (Zotero/Calibre-style) --------------------------------------- */
  .list.table { display: block; padding: 0; }
  .thead { position: sticky; top: 0; z-index: 3; display: grid; grid-template-columns: var(--cols); background: var(--bg-alt); border-bottom: 1px solid var(--border-strong); }
  .th { position: relative; display: flex; align-items: center; gap: 4px; padding: 7px 10px; text-align: left; min-width: 0;
    font-size: calc(11.5px * var(--ui-scale, 1)); font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: .04em; }
  .th:hover { color: var(--text); }
  .th.num { justify-content: flex-end; }
  .th-t { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .th-grip { position: absolute; right: -3px; top: 0; width: 7px; height: 100%; cursor: col-resize; z-index: 1; touch-action: none; }
  .th-grip:hover { background: linear-gradient(var(--accent), var(--accent)) center / 2px 60% no-repeat; }
  .trow { display: grid; grid-template-columns: var(--cols); align-items: center; width: 100%; text-align: left; border-bottom: 1px solid var(--border);
    content-visibility: auto; contain-intrinsic-size: auto 38px; }
  .trow:hover { background: var(--bg-hover); }
  .trow.sel { background: var(--accent-soft); box-shadow: inset 2px 0 0 var(--accent); }
  .td { padding: 8px 10px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font-size: calc(12.5px * var(--ui-scale, 1)); color: var(--text-muted); }
  .td.num { text-align: right; font-variant-numeric: tabular-nums; }
  .td.t { display: flex; align-items: center; gap: 6px; color: var(--heading); font-weight: 550; }
  .td.t :global(svg) { flex: none; color: var(--text-faint); }
  .td-tt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .list.table.compact .td { padding: 4px 10px; }
  .list.table.compact .trow { contain-intrinsic-size: auto 28px; }
  .cols-menu { position: fixed; z-index: 30; min-width: 172px; max-height: 70vh; overflow: auto; padding: 6px; background: var(--bg-elev);
    border: 1px solid var(--border-strong); border-radius: var(--radius-sm); box-shadow: var(--shadow-pop); display: flex; flex-direction: column; gap: 1px; }
  .cols-head { font-size: calc(10.5px * var(--ui-scale, 1)); text-transform: uppercase; letter-spacing: .06em; color: var(--text-faint); padding: 2px 8px 5px; }
  .cols-row { display: flex; align-items: center; gap: 8px; padding: 5px 8px; border-radius: var(--radius-sm); font-size: calc(12.5px * var(--ui-scale, 1)); color: var(--text); cursor: pointer; }
  .cols-row:hover { background: var(--bg-hover); }
  .scrim.bare { position: fixed; inset: 0; z-index: 29; background: transparent; border: 0; padding: 0; }
  .narrow .list.table .thead { display: none; } /* a phone: the title cell alone reads as a list */
  .narrow .list.table .trow { grid-template-columns: 1fr; }
  .narrow .list.table .td:not(.t) { display: none; }
</style>
