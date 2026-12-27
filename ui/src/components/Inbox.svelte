<script lang="ts">
  // The notification inbox (lib/inbox.svelte.ts), opened from the footer's bell (`ui.inbox`): the notices of this
  // session newest first, each with its buttons again, and below them what waits elsewhere — sync conflicts left to
  // settle, captures not yet filed — as links to their own views.
  import { tick } from "svelte";
  import Icon from "./Icon.svelte";
  import { closable } from "../lib/back";
  import { holdFocus, trapTab } from "../lib/focus-return";
  import { api } from "../lib/api";
  import { inbox, closeInbox, clearInbox, dropItem } from "../lib/inbox.svelte";
  import { leftCopies, openSyncConflicts } from "../lib/sync-copies";
  import { openCaptures } from "../lib/quick-capture.svelte";
  import { rel } from "../lib/time";

  let conflicts = $state(0);
  let captures = $state(0);
  let panel: HTMLDivElement | undefined = $state();

  // what waits elsewhere, asked each time the inbox opens (a failure just leaves the count out)
  $effect(() => {
    if (!inbox.open) return;
    void leftCopies().then((c) => (conflicts = c.length));
    void api.captures().then((c) => (captures = c.open), () => (captures = 0));
  });
  // as every box over the page: the keys go in and come back out, Escape and a phone's Back close it
  $effect(() => {
    if (!inbox.open) return;
    const back = holdFocus(), off = closable(closeInbox);
    void tick().then(() => panel?.focus());
    return () => { off(); back(); };
  });
  /** Escape wherever the keys are: a pane that finishes loading under the box may have taken them. */
  const onkeydown = (e: KeyboardEvent) => { if (inbox.open && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closeInbox(); } };

  const go = (run: () => void) => { closeInbox(); run(); };
  const icon = (kind: string) => (kind === "error" ? "warning" : kind === "success" ? "check" : "bell");
</script>

<svelte:window onkeydowncapture={onkeydown} />
{#if inbox.open}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="scrim" onpointerdown={closeInbox}></div>
  <div class="inbox" role="dialog" aria-label="Notifications" tabindex="-1" bind:this={panel} data-testid="inbox"
    onkeydown={(e) => trapTab(e, e.currentTarget)}>
    <header>
      <Icon name="bell" size={15} /><span class="title">Notifications</span>
      {#if inbox.items.length}<button class="link" onclick={clearInbox}>Clear</button>{/if}
      <button class="x" aria-label="Close" onclick={closeInbox}><Icon name="close" size={13} /></button>
    </header>
    {#if conflicts || captures}
      <div class="waiting">
        {#if conflicts}<button class="wait" onclick={() => go(openSyncConflicts)}><Icon name="refresh" size={14} />{conflicts} sync conflict{conflicts === 1 ? "" : "s"} to settle</button>{/if}
        {#if captures}<button class="wait" onclick={() => go(openCaptures)}><Icon name="inbox" size={14} />{captures} capture{captures === 1 ? "" : "s"} to file</button>{/if}
      </div>
    {/if}
    <ul>
      {#each inbox.items as it (it.id)}
        <li class={it.kind}>
          <span class="glyph"><Icon name={icon(it.kind)} size={14} /></span>
          <div class="what">
            <div class="t">{it.title}<span class="when">{rel(it.at)}</span></div>
            {#if it.body}<div class="b">{it.body}</div>{/if}
            {#if it.actions.length}<div class="acts">{#each it.actions as a}<button onclick={() => go(a.run)}>{a.label}</button>{/each}</div>{/if}
          </div>
          <button class="x" aria-label="Remove" onclick={() => dropItem(it.id)}><Icon name="close" size={12} /></button>
        </li>
      {:else}
        <li class="empty">Nothing yet. Notices from the core, errors and anything with a button land here once their toast has gone.</li>
      {/each}
    </ul>
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 60; }
  .inbox { position: fixed; left: 12px; bottom: 52px; z-index: 61; width: min(380px, calc(100vw - 24px)); max-height: min(70vh, 560px); display: flex; flex-direction: column;
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow-pop); font-size: calc(13px * var(--ui-scale, 1)); color: var(--text); outline: none; }
  header { display: flex; align-items: center; gap: 7px; padding: 9px 10px 8px 12px; border-bottom: 1px solid var(--border); color: var(--text-muted); }
  .title { flex: 1; font-weight: 600; color: var(--heading); }
  .link { color: var(--accent); font-size: .92em; padding: 2px 6px; border-radius: 4px; }
  .link:hover { background: var(--bg-hover); }
  .x { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 4px; color: var(--text-faint); flex: none; }
  .x:hover { background: var(--bg-hover); color: var(--text); }
  .waiting { display: flex; flex-direction: column; gap: 2px; padding: 6px; border-bottom: 1px solid var(--border); }
  .wait { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: var(--radius-sm); text-align: left; color: var(--text); }
  .wait:hover { background: var(--bg-hover); }
  ul { list-style: none; margin: 0; padding: 4px 0; overflow-y: auto; }
  li { display: flex; gap: 9px; align-items: flex-start; padding: 8px 8px 8px 12px; }
  li + li { border-top: 1px solid var(--border); }
  .glyph { color: var(--text-muted); padding-top: 2px; }
  li.error .glyph { color: var(--red); }
  li.success .glyph { color: var(--green); }
  .what { flex: 1; min-width: 0; }
  .t { font-weight: 500; display: flex; gap: 8px; align-items: baseline; }
  .when { margin-left: auto; color: var(--text-faint); font-weight: 400; font-size: .85em; white-space: nowrap; }
  .b { color: var(--text-muted); margin-top: 2px; overflow-wrap: anywhere; }
  .acts { display: flex; gap: 6px; margin-top: 6px; }
  .acts button { padding: 2px 9px; border: 1px solid var(--border-strong); border-radius: var(--radius-sm); }
  .acts button:hover { background: var(--bg-hover); }
  li.empty { color: var(--text-muted); padding: 14px 12px; line-height: 1.45; }
</style>
