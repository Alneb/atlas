<script lang="ts" module>
  import AppIcon from "../../../../../ui/src/components/Icon.svelte";
  import type { IconName } from "../../../../../ui/src/lib/panes";

  /** The names here that are the app's own icons. */
  const APP: Record<string, IconName> = {
    calendar: "calendar",
    right: "chevron",
    search: "search",
    plus: "plus",
    download: "download",
    x: "close",
    refresh: "refresh",
    menu: "list",
    clock: "clock",
    pin: "pin",
    note: "file-text",
    repeat: "repeat",
    trash: "trash",
    pen: "edit",
    text: "text",
    gear: "settings",
    mail: "mail",
    link: "link",
  };
  /** What the app has no icon for: lines on the same 24 px grid, in the text's colour. */
  const OWN: Record<string, string> = {
    back: "M15 18l-6-6 6-6",
    keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
    video: "M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5",
    people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-5-6",
    rss: "M5 19h.01M5 12a7 7 0 0 1 7 7M5 5a14 14 0 0 1 14 14",
    backlink: "M21 3L11 13M11 7v6h6M19 14v6H4V5h6",
    sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  };
</script>

<script lang="ts">
  let { name, size = 16, title = "" }: { name: string; size?: number; title?: string } = $props();
</script>

<span class="icon" role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : "true"}>
  {#if OWN[name]}
    <svg style:width="calc({size}px * var(--ui-scale, 1))" style:height="calc({size}px * var(--ui-scale, 1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d={OWN[name]} /></svg>
  {:else}
    <AppIcon name={APP[name] ?? "calendar"} {size} />
  {/if}
</span>

<style>
  .icon { display: inline-flex; flex: none; line-height: 0; }
</style>
