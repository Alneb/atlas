<script lang="ts">
  // The Libraries page's first tab: across every library, what the person is in the middle of, what to take next and
  // why, what they thought of the last ones, and what their servers hold (start.ts decides; nothing leaves the vault).
  import { onMount } from "svelte";
  import type { LibraryEntry, LibraryItem, LibrarySource, PluginApi } from "../../../../../ui/src/lib/plugin-api";
  import { errText } from "../../../../../ui/src/lib/text";
  import { begun, next, thoughts } from "./start";
  import Icon from "./Icon.svelte";
  import LibraryCover from "./LibraryCover.svelte";
  import Stars from "./Stars.svelte";

  let { atlas, list, show, onempty }: { atlas: PluginApi; list: LibraryEntry[]; show: (library: string, item?: string) => void; onempty: () => void } = $props();
  type Held = { entry: LibraryEntry; source: LibrarySource; items: LibraryItem[] };
  let held = $state.raw<Held[]>([]);
  let waiting = $state(1); // libraries still answering (a server may take seconds): what is known is shown meanwhile
  /** Items of a server, in its row, at most. */
  const ROW = 10;

  async function load(): Promise<void> {
    waiting = list.length;
    await Promise.all(list.map(async (entry) => {
      try {
        const source = await entry.source();
        const items = (await source.load()).map((i) => ({ ...i, from: i.from ?? source.from }));
        held = [...held.filter((h) => h.entry.id !== entry.id), { entry, source, items }];
      } catch { /* its own tab says why */ } finally { waiting--; }
    }));
    if (!anything) onempty();
  }
  onMount(() => {
    void load();
    let t: ReturnType<typeof setTimeout> | undefined;
    const off = atlas.onFilesChanged((paths) => { if (paths.length && !paths.some((p) => p.endsWith(".md"))) return; clearTimeout(t); t = setTimeout(() => { if (!filling) void load(); }, 1500); });
    return () => { off(); clearTimeout(t); };
  });

  // in the page's own order, whichever library answered first
  const all = $derived(list.flatMap((e) => held.find((h) => h.entry.id === e.id)?.items ?? []));
  const of = $derived(new Map(held.flatMap((h) => h.items.map((i) => [i, h] as const))));
  const now = $derived(begun(all));
  const then = $derived(next(all));
  const said = $derived(thoughts(all));
  const servers = $derived([...new Set(all.map((i) => i.from).filter((f): f is string => !!f))].map((from) => {
    const items = all.filter((i) => i.from === from);
    return { from, n: items.length, items: items.filter((i) => !now.includes(i)).slice(0, ROW), home: held.flatMap((h) => h.source.homes ?? []).find((h) => h.from === from) };
  }));
  const anything = $derived(now.length + then.length + said.length + servers.length > 0);

  const pick = (i: LibraryItem) => { const h = of.get(i); if (h) show(h.entry.id, i.id); };
  function open(i: LibraryItem): void { const h = of.get(i); if (h?.source.open) h.source.open(i); else pick(i); }

  // the details no service was asked for yet (a film imported with its rating only): looked up when the person says so
  const lacking = $derived(all.filter((i) => i.missing?.length && of.get(i)?.source.complete));
  const lacks = $derived([...new Set(lacking.flatMap((i) => i.missing ?? []))]);
  let filling = $state<{ done: number; of: number; failed: number } | null>(null);
  let stop = false;
  async function fill(): Promise<void> {
    const todo = lacking;
    if (!(await atlas.confirm(`Look up ${todo.length} things?`, { hint: "The services you use are asked about each one, and what they answer is written to the properties of its note. Your ratings and your text stay as they are. You can stop at any time.", ok: "Look them up", danger: false }))) return;
    stop = false;
    filling = { done: 0, of: todo.length, failed: 0 };
    let last = "";
    for (const i of todo) {
      if (stop) break;
      try { await of.get(i)?.source.complete?.(i); } catch (e) { filling.failed++; last = errText(e); }
      filling.done++;
    }
    const { done, failed } = filling;
    filling = null;
    await load();
    atlas.toast(stop ? "Stopped" : "Looked up", `${done - failed} of ${todo.length} asked about${failed ? `; ${failed} not found (${last})` : ""}`, failed === done && done ? "error" : "success");
  }
  const WORD: Record<string, string> = { cast: "cast", genres: "genres", director: "director", author: "author", artists: "artists" };
</script>

<div class="start">
  {#if now.length}
    <section>
      <h2>Go on with</h2>
      <div class="strip">
        {#each now as i (i)}
          <button class="card" onclick={() => open(i)} title="Open {i.title}">
            <LibraryCover {atlas} cover={i.cover} title={i.title} />
            {#if i.progress}<span class="bar" style:--p={i.progress} aria-label="{Math.round(i.progress * 100)} %"></span>{/if}
            <span class="t">{@html atlas.richTitle(i.title)}</span>
            <span class="m">{i.place ?? i.sub ?? ""}</span>
          </button>
        {/each}
      </div>
    </section>
  {/if}

  {#if then.length}
    <section>
      <h2>Next</h2>
      <div class="rows">
        {#each then as n (n.item)}
          <button class="next" onclick={() => pick(n.item)}>
            <span class="pic"><LibraryCover {atlas} cover={n.item.cover} title={n.item.title} /></span>
            <span class="words">
              <span class="t">{@html atlas.richTitle(n.item.title)}</span>
              {#if n.item.sub}<span class="m">{n.item.sub}</span>{/if}
              <span class="why">{n.reason || "On your list"}{#if n.item.from}<span class="from"><Icon name="server" size={12} /> {n.item.from}</span>{/if}</span>
            </span>
          </button>
        {/each}
      </div>
    </section>
  {/if}

  {#if said.length}
    <section>
      <h2>What you thought</h2>
      <div class="rows">
        {#each said as i (i)}
          <button class="next said" onclick={() => pick(i)}>
            <span class="pic"><LibraryCover {atlas} cover={i.cover} title={i.title} /></span>
            <span class="words">
              <span class="t">{@html atlas.richTitle(i.title)}</span>
              <span class="mark"><Stars value={i.rating ?? 0} /></span>
              {#await i.review?.() then text}{#if text}<span class="review">{text}</span>{/if}{/await}
            </span>
          </button>
        {/each}
      </div>
    </section>
  {/if}

  {#each servers as s (s.from)}
    <section>
      <h2><Icon name="server" size={14} /> {s.from} <span class="n">{s.n}</span>{#if s.home}{@const h = s.home}<button class="link" onclick={() => void h.run()}>{h.label}</button>{/if}</h2>
      <div class="strip">
        {#each s.items as i (i)}
          <button class="card" onclick={() => pick(i)} title={i.title}>
            <LibraryCover {atlas} cover={i.cover} title={i.title} />
            <span class="t">{@html atlas.richTitle(i.title)}</span>
          </button>
        {/each}
      </div>
    </section>
  {/each}

  {#if filling}
    <p class="lack">Looking up {filling.done + 1} of {filling.of}… <button class="atlas-btn" onclick={() => (stop = true)}>Stop</button></p>
  {:else if lacking.length}
    <p class="lack">{lacking.length} of your things have no {lacks.map((l) => WORD[l] ?? l).join(", ").replace(/, ([^,]*)$/, " or $1")}. With them, the reasons above get better. <button class="atlas-btn" onclick={() => void fill()}>Look them up…</button></p>
  {/if}
  {#if waiting > 0}<p class="lack">Looking through your libraries…</p>{/if}
</div>

<style>
  .start { overflow: auto; padding: 8px 24px 40px; }
  section { max-width: 1080px; padding: 18px 0 20px; border-bottom: 1px solid var(--border); }
  h2 { display: flex; align-items: center; gap: 7px; margin: 0 0 12px; font-size: calc(15px * var(--ui-scale, 1)); font-weight: 650; color: var(--heading, var(--text)); }
  h2 .n { font-weight: 500; font-size: .85em; color: var(--text-faint); }
  h2 .link { margin-left: auto; font-weight: 500; font-size: .85em; }
  .strip { display: grid; grid-auto-flow: column; grid-auto-columns: 112px; gap: 14px; overflow-x: auto; padding-bottom: 6px; }
  .card { position: relative; display: flex; flex-direction: column; gap: 3px; min-width: 0; text-align: left; }
  .t { font-weight: 600; font-size: calc(13px * var(--ui-scale, 1)); color: var(--text); overflow-wrap: anywhere; }
  .card .t { margin-top: 4px; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .m { font-size: calc(12px * var(--ui-scale, 1)); color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .card:hover .t, .next:hover .t { color: var(--accent); }
  .bar { height: 3px; border-radius: 2px; background: linear-gradient(to right, var(--accent) calc(var(--p) * 100%), var(--border) 0); }
  .rows { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 14px 28px; }
  .next { display: grid; grid-template-columns: 58px minmax(0, 1fr); gap: 12px; align-items: start; text-align: left; }
  .words { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
  .next .t { font-size: calc(14px * var(--ui-scale, 1)); }
  .why { font-size: calc(12.5px * var(--ui-scale, 1)); line-height: 1.4; color: var(--text-muted); }
  .from { display: inline-flex; align-items: center; gap: 4px; margin-left: 8px; color: var(--text-faint); }
  .mark { font-size: calc(14px * var(--ui-scale, 1)); }
  .review { font-size: calc(13px * var(--ui-scale, 1)); line-height: 1.5; color: var(--text); display: -webkit-box; -webkit-line-clamp: 3; line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .lack { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 16px 0 0; font-size: calc(13px * var(--ui-scale, 1)); color: var(--text-muted); }
</style>
