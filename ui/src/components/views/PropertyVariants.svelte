<script lang="ts">
  // The `property-variants` block: a property's values written several ways — `Report` and `report`, `collection` and
  // `collections` — that a base filtering on one spelling silently splits (property_variants.rs). Each group shows its
  // spellings with how many notes use each, the most used chosen; "Make them one" first lists the notes that would
  // change (a dry run), then writes the chosen spelling into each through its own frontmatter edit. Nothing is written
  // without that second click.
  //   type: property-variants
  // Opened by the command "Properties: values written several ways".
  import { onMount } from "svelte";
  import { api } from "../../lib/api";
  import { openPath } from "../../lib/dock";
  import { toast } from "../../lib/state.svelte";
  import { errText } from "../../lib/text";
  import Icon from "../Icon.svelte";

  interface Group { key: string; values: { value: string; notes: number }[]; to: string }
  /** A group being made one: the spelling kept, and once asked, the notes the change would write. */
  interface Pick { to: string; notes?: string[]; busy?: boolean }

  let groups = $state<Group[]>([]);
  let picks = $state<Record<string, Pick>>({});
  let loading = $state(true);
  let error = $state("");
  let filter = $state("");

  const id = (g: Group) => `${g.key}\u0000${g.values.map((v) => v.value).join("\u0000")}`;

  async function load(): Promise<void> {
    loading = true;
    error = "";
    try {
      groups = await api.propertyVariants();
      picks = Object.fromEntries(groups.map((g) => [id(g), { to: g.to }]));
    } catch (e) {
      error = errText(e);
    } finally {
      loading = false;
    }
  }
  onMount(() => void load());

  const shown = $derived.by(() => {
    const q = filter.trim().toLowerCase();
    return q ? groups.filter((g) => g.key.toLowerCase().includes(q) || g.values.some((v) => v.value.toLowerCase().includes(q))) : groups;
  });

  const others = (g: Group, to: string) => g.values.map((v) => v.value).filter((v) => v !== to);

  /** First click: which notes would change (nothing written). */
  async function preview(g: Group): Promise<void> {
    const p = picks[id(g)];
    p.busy = true;
    try {
      p.notes = (await api.renamePropertyValue(g.key, others(g, p.to), p.to, false)).notes;
    } catch (e) {
      toast(`Could not read the notes using ${g.key}`, errText(e), "error");
    } finally {
      p.busy = false;
    }
  }

  /** Second click: the chosen spelling written into those notes. */
  async function apply(g: Group): Promise<void> {
    const p = picks[id(g)];
    p.busy = true;
    try {
      const { notes } = await api.renamePropertyValue(g.key, others(g, p.to), p.to, true);
      toast(`${g.key}: “${p.to}” in ${notes.length} note${notes.length === 1 ? "" : "s"}`, others(g, p.to).map((v) => `“${v}”`).join(", ") + " written as one.", "success");
      await load();
    } catch (e) {
      toast(`Could not change ${g.key}`, errText(e), "error");
      p.busy = false;
    }
  }
</script>

<div class="pv" data-testid="property-variants">
  <div class="head">
    <Icon name="hash" size={15} />
    <span class="title">Values written several ways</span>
    <input class="filter" type="search" placeholder="Filter…" aria-label="Filter the properties" bind:value={filter} />
    <button class="icon-btn" title="Look again" aria-label="Refresh" onclick={() => void load()}><Icon name="refresh" size={13} /></button>
  </div>
  <p class="about">A property's values that differ only in case or a plural ending. A base or a search looking for one spelling misses the notes with the other. Pick the one to keep: nothing is written before you see which notes change.</p>
  {#if error}
    <p class="empty">{error}</p>
  {:else if loading && !groups.length}
    <p class="empty">Reading the notes' properties…</p>
  {:else if !shown.length}
    <p class="empty">{groups.length ? "Nothing matches." : "Every property's values are written one way."}</p>
  {:else}
    <ul>
      {#each shown as g (id(g))}
        {@const p = picks[id(g)]}
        <li>
          <div class="key">{g.key}</div>
          <div class="spellings" role="radiogroup" aria-label="The spelling of {g.key} to keep">
            {#each g.values as v (v.value)}
              <button role="radio" aria-checked={p.to === v.value} class="spelling" class:on={p.to === v.value} onclick={() => { p.to = v.value; p.notes = undefined; }}>
                <span class="value">{v.value}</span><span class="count">{v.notes}</span>
              </button>
            {/each}
          </div>
          <div class="acts">
            {#if p.notes}
              <span class="will">{p.notes.length} note{p.notes.length === 1 ? "" : "s"} will say “{p.to}”</span>
              <button class="btn" onclick={() => (p.notes = undefined)}>Cancel</button>
              <button class="btn primary" disabled={p.busy || !p.notes.length} onclick={() => void apply(g)}>Write them</button>
            {:else}
              <button class="btn primary" disabled={p.busy} onclick={() => void preview(g)} title="List the notes that would change; nothing is written yet">Make them one…</button>
            {/if}
          </div>
          {#if p.notes?.length}
            <ul class="notes">
              {#each p.notes as n (n)}
                <li><button class="note" onclick={() => void openPath(n)} title="Open {n}">{n}</button></li>
              {/each}
            </ul>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .pv { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; font-family: var(--font-ui); font-size: calc(13px * var(--ui-scale, 1)); color: var(--text); min-height: 0; }
  .head { display: flex; align-items: center; gap: 8px; color: var(--text-muted); }
  .title { font-weight: 600; color: var(--text); }
  .filter { margin-left: auto; width: min(220px, 40%); height: calc(26px * var(--ui-scale, 1)); padding: 0 8px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text); font: inherit; }
  .filter:focus { outline: none; border-color: var(--accent); }
  .about { margin: 0 0 4px; color: var(--text-faint); font-size: .92em; }
  .empty { margin: 12px 2px; color: var(--text-faint); }
  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; overflow: auto; }
  ul > li { display: grid; grid-template-columns: minmax(90px, 160px) 1fr auto; align-items: center; gap: 4px 12px; padding: 8px 6px; border-bottom: 1px solid var(--border); }
  .key { color: var(--text-muted); font-family: var(--font-mono); font-size: .92em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .spellings { display: flex; flex-wrap: wrap; gap: 6px; }
  .spelling { display: inline-flex; align-items: center; gap: 6px; height: calc(24px * var(--ui-scale, 1)); padding: 0 4px 0 9px; border: 1px solid var(--border); border-radius: 999px; background: var(--bg); color: var(--text); font: inherit; cursor: pointer; }
  .spelling:hover { border-color: var(--border-strong); }
  .spelling.on { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 12%, transparent); }
  .count { min-width: 1.6em; padding: 0 5px; border-radius: 999px; background: var(--bg-hover); color: var(--text-muted); font-size: .85em; font-variant-numeric: tabular-nums; text-align: center; }
  .acts { display: flex; align-items: center; gap: 6px; justify-self: end; }
  .will { color: var(--text-muted); font-size: .92em; }
  .btn { height: calc(24px * var(--ui-scale, 1)); padding: 0 9px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text); font: inherit; font-size: .92em; cursor: pointer; }
  .btn:hover:not(:disabled) { border-color: var(--border-strong); }
  .btn.primary { border-color: var(--accent); color: var(--accent); }
  .btn:disabled { opacity: .5; cursor: default; }
  .notes { grid-column: 2 / -1; max-height: 160px; gap: 0; }
  .notes li { display: block; padding: 0; border: 0; }
  .note { width: 100%; padding: 2px 4px; border: 0; background: none; color: var(--text-muted); font: inherit; font-size: .92em; text-align: left; cursor: pointer; border-radius: var(--radius-sm); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .note:hover { background: var(--bg-hover); color: var(--text); }
</style>
