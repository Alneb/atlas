<script lang="ts">
  // A day's note button (week, day and month heads): marked when the day has a note, faint until hovered when not; a
  // click opens the note, made first from the vault's log template (plugin API v41 `atlas.dayNote`). Nothing on an
  // older Atlas.
  import { DAYS, ymd } from "./api";
  import Icon from "./Icon.svelte";
  import type { Cal } from "./store.svelte";

  let { cal, d }: { cal: Cal; d: Date } = $props();
  const has = $derived(!!cal.dayPaths[ymd(d)]);
</script>

{#if cal.canDays}
  <button class="daynote" class:has style:--c={cal.colorOf(DAYS)} onclick={(ev) => { ev.stopPropagation(); void cal.openDay(d); }}
    title={has ? "Open this day's note" : "Make this day's note"} aria-label={has ? "Open this day's note" : "Make this day's note"}>
    <Icon name="note" size={13} />
  </button>
{/if}

<style>
  .daynote { all: unset; cursor: pointer; display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 5px; color: var(--text-faint); opacity: 0; transition: opacity .12s; }
  .daynote.has { color: var(--c); opacity: 1; }
  :global(.dh:hover) > .daynote, :global(.cell:hover) > .daynote, .daynote:focus-visible { opacity: 1; }
  @media (hover: none) { .daynote { opacity: .55; } } /* a touch screen has no hover to reveal it */
  .daynote:hover { background: var(--bg-hover); color: var(--text); }
  .daynote:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
</style>
