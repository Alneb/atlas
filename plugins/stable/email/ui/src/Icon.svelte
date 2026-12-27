<script lang="ts" module>
  import AppIcon from "../../../../../ui/src/components/Icon.svelte";
  import type { IconName } from "../../../../../ui/src/lib/panes";

  /** The names here that are the app's own icons. */
  const APP: Record<string, IconName> = {
    inbox: "inbox",
    clock: "clock",
    draft: "edit",
    trash: "trash",
    folder: "folder",
    search: "search",
    more: "more",
    pen: "edit",
    check: "check",
    x: "close",
    down: "chevron-down",
    right: "chevron",
    note: "file-text",
    refresh: "refresh",
    gear: "settings",
    calendar: "calendar",
    image: "image",
    menu: "list",
    plus: "plus",
    person: "user",
    bell: "bell",
    open: "external-link",
    save: "download",
    link: "link",
  };
  /** What the app has no icon for: lines on the same 24 px grid, in the text's colour. */
  const OWN: Record<string, string> = {
    star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z",
    send: "M21 3L10 14M21 3l-7 18-4-7-7-4z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M10 12h4",
    spam: "M12 3l9 16H3zM12 10v4M12 17v.5",
    label: "M3 12V4h8l10 10-8 8z M7.5 8.5h.01",
    all: "M4 6h16M4 12h16M4 18h16",
    attach: "M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7",
    reply: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 6 6v5",
    replyall: "M7 14L2 9l5-5M12 14L7 9l5-5M7 9h7a6 6 0 0 1 6 6v5",
    forward: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0-6 6v5",
    back: "M15 18l-6-6 6-6",
    up: "M6 15l6-6 6 6",
    filter: "M3 5h18l-7 8v6l-4 2v-8z",
    unread: "M4 6h16v12H4zM4 7l8 6 8-6",
    read: "M3 10l9-6 9 6v9H3zM3 10l9 6 9-6",
    layout: "M3 4h18v16H3zM9 4v16M9 12h12",
    news: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5",
    lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
    keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  };
</script>

<script lang="ts">
  let { name, size = 16, title = "", filled = false }: { name: string; size?: number; title?: string; filled?: boolean } = $props();
</script>

<span class="icon" role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : "true"}>
  {#if OWN[name]}
    <svg style:width="calc({size}px * var(--ui-scale, 1))" style:height="calc({size}px * var(--ui-scale, 1))" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d={OWN[name]} /></svg>
  {:else}
    <AppIcon name={APP[name] ?? "folder"} {size} />
  {/if}
</span>

<style>
  .icon { display: inline-flex; flex: none; line-height: 0; }
</style>
