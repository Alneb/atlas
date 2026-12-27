<script lang="ts">
  // The `projects` block: the vault's projects (lib/projects.svelte.ts), each unfolding to its notes, runs, papers, code
  // folder and shells. The name unfolds; the page button beside it opens the project's own note.
  import { onMount } from "svelte";
  import type { BlockHost } from "../../lib/blocks";
  import { openPath } from "../../lib/nav";
  import { pick } from "../../lib/palette.svelte";
  import type { IconName } from "../../lib/panes";
  import { GROUPS, isOngoing, type Group, type Item, type Project } from "../../lib/projects-group";
  import { openCode, openShell, projects, shellsOf, toggleRow, watchProjects } from "../../lib/projects.svelte";
  import { sideWide } from "../../lib/sidebar.svelte";
  import { activate, tabs } from "../../lib/tabs.svelte";
  import Icon from "../Icon.svelte";

  let { host }: { host: BlockHost } = $props();
  const inSidebar = $derived(host === "side");
  const wide = $derived(!inSidebar || sideWide());
  let el = $state<HTMLElement>();
  onMount(() => watchProjects(() => el));

  /** Rows of a group shown in place; the rest are a search away. */
  const FEW = 6;
  const LABEL: Record<Group, string> = { notes: "Notes", runs: "Runs", papers: "Papers" };
  const ICON: Record<Group, IconName> = { notes: "file-text", runs: "terminal", papers: "pdf" };
  const shown = $derived(new Set(tabs.groups.flatMap((g) => g.tabs).filter((t) => t.active && t.path).map((t) => t.path!)));
  const isOpen = (id: string) => projects.open.includes(id);
  const holds = (p: Project) => (p.note && shown.has(p.note)) || GROUPS.some((g) => p[g].some((i) => shown.has(i.path)));

  function all(p: Project, g: Group, study?: string) {
    const items = p[g].filter((i) => !study || i.study === study);
    pick({ placeholder: `Search the ${items.length} ${g} of ${study ?? p.title}…`, tag: LABEL[g], icon: ICON[g],
      items: items.map((i) => ({ value: i.path, title: i.title, detail: [i.study, i.status, i.date.slice(0, 10)].filter(Boolean).join(" · "), icon: ICON[g] })),
      onpick: (path) => openPath(path) });
  }
</script>

{#snippet leaf(i: Item)}
  <button class="row leaf" class:on={shown.has(i.path)} title={`${i.title}${i.status ? ` · ${i.status}` : ""}`} onclick={() => openPath(i.path)}>
    <span class="name">{i.title}</span>
    {#if isOngoing(i)}<span class="live" title={i.status}></span>{/if}
  </button>
{/snippet}

{#if projects.list.length || projects.error || !inSidebar}
  <div class="projects" class:wide bind:this={el} data-testid="projects">
    {#if wide}
      <div class="side-head"><span>Projects</span></div>
      {#if projects.error}<p class="hint">The projects could not be read: {projects.error}</p>{/if}
      {#each projects.list as p (p.key)}
        {@const open = isOpen(p.key)}
        {@const live = p.runs.filter(isOngoing).length}
        <div class="line">
          <button class="row project" class:holds={!open && holds(p)} aria-expanded={open} onclick={() => toggleRow(p.key)} title={p.title}>
            <span class="turn" class:open><Icon name="chevron-down" size={12} /></span>
            <span class="name">{p.title}</span>
            {#if live}<span class="live" title="{live} runs going"></span>{/if}
          </button>
          {#if p.note}<button class="icon-btn own" class:on={shown.has(p.note)} aria-label="Open the note of {p.title}" title="Open its note" onclick={() => openPath(p.note!)}><Icon name="file-text" size={13} /></button>{/if}
        </div>
        {#if open}
          <div class="inside">
            {#each GROUPS as g}
              {#if p[g].length}
                {@const id = `${p.key}/${g}`}
                <button class="row group" aria-expanded={isOpen(id)} onclick={() => toggleRow(id)}>
                  <Icon name={ICON[g]} size={13} /><span class="name">{LABEL[g]}</span><span class="n">{p[g].length}</span>
                </button>
                {#if isOpen(id)}
                  <div class="inside">
                    {#if g === "runs" && p.studies.length}
                      <!-- runs of a study are named alike (their parameters): the studies are what one looks for -->
                      {#each p.studies.slice(0, FEW) as s (s.title)}
                        <button class="row leaf" class:on={!!s.path && shown.has(s.path)} title="{s.title} · {s.runs} runs" onclick={() => (s.path ? openPath(s.path) : all(p, g, s.title))}>
                          <span class="name">{s.title}</span>{#if s.ongoing}<span class="live" title="{s.ongoing} runs going"></span>{/if}<span class="n">{s.runs}</span>
                        </button>
                      {/each}
                    {:else}{#each p[g].slice(0, FEW) as i (i.path)}{@render leaf(i)}{/each}{/if}
                    {#if p[g].length > FEW}<button class="row leaf rest" onclick={() => all(p, g)}><span class="name">Search all {p[g].length}…</span></button>{/if}
                  </div>
                {/if}
              {/if}
            {/each}
            {#if p.code}
              <button class="row group" onclick={() => openCode(p)} title={p.code}><Icon name="folder-open" size={13} /><span class="name">Code</span></button>
              {#each shellsOf(p, tabs.open) as s (s.id)}
                <button class="row group" onclick={() => activate(s.id)}><Icon name="terminal" size={13} /><span class="name">{s.title === p.title ? "Terminal" : s.title}</span></button>
              {:else}
                <button class="row group" onclick={() => openShell(p)} title="A shell in {p.code}"><Icon name="terminal" size={13} /><span class="name">Terminal</span></button>
              {/each}
            {/if}
          </div>
        {/if}
      {:else}
        {#if !projects.error}<p class="hint">No projects yet. A note with <code>type: Project</code> is one; notes and runs join it with <code>project:</code>.</p>{/if}
      {/each}
    {/if}
  </div>
{/if}

<style>
  .projects.wide { padding: 0 8px 8px; max-height: 40vh; overflow: hidden auto; scrollbar-width: thin; }
  .side-head { position: sticky; top: 0; z-index: 1; margin: 0 -8px; background: var(--bg-app); } /* full width, as the other headings of the bar */
  .line { display: flex; align-items: center; }
  .row { position: relative; display: flex; align-items: center; gap: 7px; width: 100%; min-width: 0; height: 28px; padding: 0 6px; border-radius: 7px; color: var(--text-muted); text-align: left; font-size: calc(13px * var(--ui-scale, 1)); }
  .row:hover { background: var(--bg-hover); color: var(--text); }
  .project { flex: 1; padding-left: calc(var(--side-inset) - 14px); color: var(--text); }
  .project.holds .name { color: var(--accent); }
  .name { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .turn { display: inline-flex; flex: none; color: var(--text-faint); transform: rotate(-90deg); transition: transform .12s; }
  .turn.open { transform: none; }
  .own { flex: none; color: var(--text-faint); }
  .own.on { color: var(--accent); }
  /* what is inside hangs from a thin line, so where a project ends is seen */
  .inside { margin-left: 14px; padding-left: 6px; border-left: 1px solid var(--border); }
  .group > :global(svg) { flex: none; color: var(--text-faint); }
  .n { flex: none; color: var(--text-faint); font-size: .85em; font-variant-numeric: tabular-nums; }
  .leaf { height: 26px; }
  .leaf.on { background: var(--accent-soft); color: var(--accent); }
  .rest { color: var(--text-faint); }
  .live { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--green); }
  .hint { margin: 0; padding: 4px 9px; color: var(--text-faint); font-size: calc(12px * var(--ui-scale, 1)); line-height: 1.4; }
</style>
