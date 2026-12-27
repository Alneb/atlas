<script lang="ts">
  // A pane's path as breadcrumbs — one header for notes, pages and bases (`[editor] breadcrumbs`): each folder opens
  // the explorer there with the next step selected; the file itself last, with its icon. `children`: what the pane
  // adds at the right (a note's date and its Properties toggle, a base's "Edit YAML"). With `tab` (the pane's panel id):
  // the bookmark toggle (the file in the vault's bookmarks, `.atlas/bookmarks.yaml`: filled when it is there), Share
  // (the copy rows, then the plugins' rows for a tab: Export…, Print) and ⋯, the tab's own menu (one menu per tab).
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";
  import { open } from "../lib/nav";
  import { fileIcon } from "../lib/panes";
  import { shownName, wikilinkFor } from "../lib/paths";
  import { settings } from "../lib/settings.svelte";
  import { below, popMenu, type MenuItem } from "../lib/menu";
  import { copy } from "../lib/app-menu";
  import { pluginMenu } from "../lib/plugin-menus";
  import { tabMenu } from "../lib/sidebar.svelte";
  import { addBookmark, bookmarks, removeBookmark } from "../lib/bookmarks.svelte";

  let { path, tab, kind, children }: { path: string; tab?: string; kind?: string; children?: Snippet } = $props();

  // a Markdown link works outside the vault's apps (a chat, a mail); its path is relative to the vault
  const mdLink = (p: string) => `[${shownName(p.split("/").pop() ?? p)}](${p.split("/").map(encodeURIComponent).join("/")})`;
  function share(e: MouseEvent): void {
    const items: MenuItem[] = [
      { label: "Copy link", icon: "link", detail: wikilinkFor(path), run: () => void copy(wikilinkFor(path)) },
      { label: "Copy Markdown link", icon: "link", run: () => void copy(mdLink(path)) },
      { label: "Copy path", icon: "copy", run: () => void copy(path) },
    ];
    const more = pluginMenu("tab", { path, kind });
    popMenu(below(e, more.length ? [...items, "sep", ...more] : items, 2, { title: "Share", detail: shownName(path), icon: "share" }));
  }
  function noteMenu(e: MouseEvent, id: string): void {
    const m = tabMenu({ id, path, kind });
    popMenu(below(e, m.items, 2, m.head));
  }
  // the file's own bookmark (a heading's is another one); the toggle adds or removes it
  const marked = $derived(bookmarks.list.find((b) => b.target.kind === "file" && b.target.path === path && !b.target.heading));
  function toggleMark(): void {
    if (marked) void removeBookmark(marked);
    else addBookmark({ target: { kind: "file", path } });
  }
  const segs = $derived(path.split("/"));
  const upTo = (i: number) => segs.slice(0, i + 1).join("/");
</script>

{#if settings.config?.editor.breadcrumbs ?? true}
  <nav class="crumbs" aria-label="Path">
    <span class="trail">
      {#each segs as seg, i}
        {#if i > 0}<span class="sep">›</span>{/if}
        {#if i < segs.length - 1}
          <button class="seg" title="Show {upTo(i)} in the explorer"
            onclick={() => open({ kind: "explorer", source: "vault", place: "", path: upTo(i), select: segs[i + 1] })}>{seg}</button>
        {:else}
          <span class="seg file"><Icon name={fileIcon(path)} size={13} /><span class="own">{shownName(seg)}</span></span>
        {/if}
      {/each}
    </span>
    {@render children?.()}
    {#if tab}
      <button class="crumb-act mark" class:on={!!marked} aria-pressed={!!marked} data-testid="crumbs-bookmark"
        title={marked ? "Bookmarked: click to remove it from the bookmarks" : "Bookmark: list it in the sidebar's bookmarks and the palette"}
        aria-label={marked ? "Remove the bookmark" : "Bookmark"} onclick={toggleMark}><Icon name="bookmark" size={14} /></button>
      <button class="crumb-act" title="Share: copy a link, export, print" aria-label="Share" data-testid="crumbs-share" onclick={share}><Icon name="share" size={14} /></button>
      <button class="crumb-act" title="The tab's menu" aria-label="More" data-testid="crumbs-more" onclick={(e) => noteMenu(e, tab)}><Icon name="more" size={14} /></button>
    {/if}
  </nav>
{/if}

<style>
  .crumbs { flex: none; display: flex; align-items: center; gap: 2px; padding: 4px calc(14px + var(--half-close-room, 0px)) 4px 14px; min-height: 26px; overflow: hidden; white-space: nowrap;
    font-size: calc(12px * var(--ui-scale, 1)); color: var(--text-faint); border-bottom: 1px solid var(--border); }
  /* short of room, the folders give way first: the file's own name is what one reads */
  .seg { flex: 0 20 auto; min-width: 1.6em; overflow: hidden; text-overflow: ellipsis; padding: 1px 4px; border-radius: 4px; color: var(--text-muted); }
  button.seg:hover { background: var(--bg-hover); color: var(--text); }
  .seg.file { flex-shrink: 1; display: inline-flex; gap: 5px; align-items: center; color: var(--text); }
  .own { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  /* a phone's top bar has the name already: here only where it is */
  :global(html.phone) :is(.seg.file, .sep:has(+ .seg.file)) { display: none; }
  .sep { flex: none; opacity: .6; }
  .crumb-act { flex: none; display: grid; place-items: center; width: calc(24px * var(--ui-scale, 1)); height: calc(22px * var(--ui-scale, 1)); padding: 0; border-radius: var(--radius-sm); color: var(--text-faint); }
  .crumb-act:hover { background: var(--bg-hover); color: var(--text); }
  .mark.on { color: var(--accent); }
  .mark.on :global(svg path) { fill: currentColor; }
  .trail { flex: 1; min-width: 0; display: flex; align-items: center; gap: 2px; overflow: hidden; }
</style>
