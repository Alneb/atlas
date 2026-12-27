<script lang="ts">
  // The phone's top bar (lib/phone.svelte.ts): Back and the name of the pane on screen — what a phone app shows at the top
  // (the vertical tabs layout has no tab strip there) — and New…, in the bar so that nothing floats over what is read.
  import { canNavigate, navigate } from "../lib/nav";
  import { activate, tabOrder, tabs } from "../lib/tabs.svelte";
  import { allApps } from "../lib/apps.svelte";
  import Icon from "./Icon.svelte";

  // an open app (Home, Library…) is not among the groups' tabs: named as its tile in the bar is
  const tab = $derived([...tabs.groups.flatMap((g) => g.tabs), ...tabs.apps].find((t) => t.active) ?? null);
  const shown = $derived(tab && { title: allApps().find((a) => a.ids.includes(tab.id))?.title ?? tab.title });
  // read again when the active tab changes, so Back is shown only when it goes somewhere
  const back = $derived(shown ? canNavigate(-1) : false);

  // a sideways swipe on the bar shows the next / previous tab (the app's top bar does the same: AtlasActivity)
  let from: { x: number; y: number } | null = null;
  function swiped(e: TouchEvent): void {
    const t = e.changedTouches[0];
    if (!from || !t) return;
    const dx = t.clientX - from.x, dy = t.clientY - from.y;
    from = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    const ids = tabOrder(), at = tabs.active ? ids.indexOf(tabs.active) : -1;
    const next = ids[at + (dx < 0 ? 1 : -1)]; // no wrapping: the ends are ends
    if (next) activate(next);
  }

  const newThing = () => void import("../lib/new-thing").then((m) => m.newThing());
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -- the swipe is a touch shortcut; the tabs sheet does the same -->
<header class="phone-top" ontouchstart={(e) => (from = { x: e.touches[0].clientX, y: e.touches[0].clientY })} ontouchend={swiped}>
  <button class="back" class:hidden={!back} aria-label="Back" onclick={() => navigate(-1)}><Icon name="chevron" size={20} /></button>
  <span class="title">{shown?.title ?? "Atlas"}</span>
  <button class="plus" aria-label="New…" title="New…" onclick={newThing}><Icon name="plus" size={20} /></button>
</header>

<style>
  .phone-top { flex: none; display: flex; align-items: center; gap: 4px; height: 52px; padding: 0 8px; background: var(--bg); border-bottom: 1px solid var(--border); }
  .back, .plus { flex: none; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 22px; color: var(--text); }
  .back { transform: rotate(180deg); }
  .back:active, .plus:active { background: var(--bg-hover); }
  .hidden { visibility: hidden; }
  .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(17px * var(--ui-scale, 1)); font-weight: 600; color: var(--text); }
</style>
