<script lang="ts">
  // A pane's path as breadcrumbs — one header for notes, pages and bases (`[editor] breadcrumbs`): each folder opens
  // the explorer there with the next step selected; the file itself last, with its icon. `children`: what the pane
  // adds at the right (a note's date and its Properties toggle, a base's "Edit YAML").
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";
  import { open } from "../lib/dock";
  import { fileIcon } from "../lib/panes";
  import { shownName } from "../lib/paths";
  import { settings } from "../lib/settings.svelte";

  let { path, children }: { path: string; children?: Snippet } = $props();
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
          <span class="seg file"><Icon name={fileIcon(path)} size={13} />{shownName(seg)}</span>
        {/if}
      {/each}
    </span>
    {@render children?.()}
  </nav>
{/if}

<style>
  .crumbs { flex: none; display: flex; align-items: center; gap: 2px; padding: 4px calc(14px + var(--half-close-room, 0px)) 4px 14px; min-height: 26px; overflow: hidden; white-space: nowrap;
    font-size: calc(12px * var(--ui-scale, 1)); color: var(--text-faint); border-bottom: 1px solid var(--border); }
  .seg { padding: 1px 4px; border-radius: 4px; color: var(--text-muted); }
  button.seg:hover { background: var(--bg-hover); color: var(--text); }
  .seg.file { display: inline-flex; gap: 5px; align-items: center; color: var(--text); }
  .sep { opacity: .6; }
  .trail { flex: 1; min-width: 0; display: flex; align-items: center; gap: 2px; overflow: hidden; }
</style>
