<script lang="ts">
  // The `projects` block, and the side panel's Projects: the vault's projects (lib/projects.svelte.ts), and the one gone
  // into — its note, code and terminal at the top, then its runs by study, notes and papers, the last worked on first.
  import { onMount } from "svelte";
  import type { BlockHost } from "../../lib/blocks";
  import { openPath } from "../../lib/nav";
  import { pick } from "../../lib/palette.svelte";
  import type { IconName } from "../../lib/panes";
  import { GROUPS, isOngoing, type Group, type Item, type Project } from "../../lib/projects-group";
  import { enterProject, openCode, openShell, projects, shellsOf, watchProjects } from "../../lib/projects.svelte";
  import { sideWide } from "../../lib/sidebar.svelte";
  import { activate, tabs } from "../../lib/tabs.svelte";
  import { rel } from "../../lib/time";
  import Icon from "../Icon.svelte";

  let { host }: { host: BlockHost } = $props();
  const wide = $derived(host !== "side" || sideWide());
  let el = $state<HTMLElement>();
  onMount(() => watchProjects(() => el));

  /** Rows of a part shown in place; the rest are a search away. */
  const FEW = 8;
  const LABEL: Record<Group, string> = { runs: "Runs", notes: "Notes", papers: "Papers" };
  const ICON: Record<Group, IconName> = { notes: "file-text", runs: "terminal", papers: "pdf" };
  const ORDER = [...GROUPS].sort((a, b) => Object.keys(LABEL).indexOf(a) - Object.keys(LABEL).indexOf(b));
  const at = $derived(projects.list.find((p) => p.key === projects.at));
  const shown = $derived(new Set(tabs.groups.flatMap((g) => g.tabs).filter((t) => t.active && t.path).map((t) => t.path!)));
  const going = (p: Project) => p.runs.filter(isOngoing).length;
  const count = (n: number, one: string) => (n ? `${n} ${one}${n === 1 ? "" : "s"}` : "");
  const sum = (p: Project) => [count(p.runs.length, "run"), count(p.notes.length, "note"), count(p.papers.length, "paper")].filter(Boolean).join(" · ");
  const when = (d: string) => { const t = Date.parse(d.replace(" ", "T")); return Number.isNaN(t) ? "" : rel(t); };

  function all(p: Project, g: Group, study?: string) {
    const items = p[g].filter((i) => !study || i.study === study);
    pick({ placeholder: `Search the ${items.length} ${g} of ${study ?? p.title}…`, tag: LABEL[g], icon: ICON[g],
      items: items.map((i) => ({ value: i.path, title: i.title, detail: [i.study, i.status, i.date.slice(0, 10)].filter(Boolean).join(" · "), icon: ICON[g] })),
      onpick: (path) => openPath(path) });
  }
</script>

{#snippet row(title: string, on: boolean, tip: string, side: string, live: boolean, go: () => void)}
  <button class="row" class:on title={tip} onclick={go}>
    <span class="name">{title}</span>{#if live}<span class="live" title="Running"></span>{/if}{#if side}<span class="n">{side}</span>{/if}
  </button>
{/snippet}
{#snippet item(i: Item)}{@render row(i.title, shown.has(i.path), [i.title, i.status, when(i.date)].filter(Boolean).join(" · "), "", isOngoing(i), () => openPath(i.path))}{/snippet}

{#if wide}
  <div class="projects" bind:this={el} data-testid="projects">
    <div class="scroll">
      {#if projects.error}<p class="hint">The projects could not be read: {projects.error}</p>
      {:else if at}
        <header>
          <button class="icon-btn back" aria-label="All projects" title="All projects" onclick={() => enterProject("")}><Icon name="chevron" size={14} /></button>
          <h3 title={at.title}>{at.title}</h3>
        </header>
        <div class="does">
          {#if at.note}<button class:on={shown.has(at.note)} onclick={() => openPath(at!.note!)} title="The project's own note"><Icon name="file-text" size={14} />Note</button>{/if}
          {#if at.code}
            {@const shell = shellsOf(at, tabs.open)[0]}
            <button onclick={() => openCode(at!)} title={at.code}><Icon name="folder-open" size={14} />Code</button>
            <button onclick={() => (shell ? activate(shell.id) : openShell(at!))} title={shell ? "Its terminal" : `A terminal in ${at.code}`}><Icon name="terminal" size={14} />Terminal</button>
          {/if}
        </div>
        {#each ORDER as g (g)}
          {#if at[g].length}
            <section>
              <button class="part" title="Search all {at[g].length}" onclick={() => all(at!, g)}><span>{LABEL[g]}</span><span class="n">{at[g].length}</span><Icon name="search" size={12} /></button>
              {#if g === "runs" && at.studies.length}
                <!-- runs of a study are named alike (their parameters): the studies are what one looks for -->
                {#each at.studies.slice(0, FEW) as s (s.title)}
                  {@render row(s.title, !!s.path && shown.has(s.path), `${s.title} · ${count(s.runs, "run")}${s.newest ? ` · last ${when(s.newest)}` : ""}`, String(s.runs), !!s.ongoing, () => (s.path ? openPath(s.path) : all(at!, g, s.title)))}
                {/each}
              {:else}{#each at[g].slice(0, FEW) as i (i.path)}{@render item(i)}{/each}{/if}
            </section>
          {/if}
        {/each}
      {:else}
        {#each projects.list as p (p.key)}
          {@const live = going(p)}
          <button class="card" onclick={() => enterProject(p.key)}>
            <span class="top"><span class="name">{p.title}</span>{#if live}<span class="live"></span>{/if}<span class="n">{when(p.newest)}</span></span>
            <span class="sum">{live ? `${live} running · ` : ""}{sum(p) || "Nothing in it yet"}</span>
          </button>
        {:else}<p class="hint">No projects yet. A note with <code>type: Project</code> is one; notes and runs join it with <code>project:</code>.</p>{/each}
      {/if}
    </div>
  </div>
{/if}

<style>
  .projects { height: 100%; display: flex; flex-direction: column; min-height: 0; font-size: calc(13px * var(--ui-scale, 1)); }
  .scroll { flex: 1; min-height: 0; overflow: hidden auto; padding: 2px 0 12px; }
  button { font: inherit; text-align: left; }
  .name { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .n { flex: none; color: var(--text-faint); font-size: .86em; font-variant-numeric: tabular-nums; }
  .live { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--green); }

  .card { display: flex; flex-direction: column; gap: 2px; width: 100%; padding: 9px 10px; border-bottom: 1px solid var(--border); color: var(--text); }
  .card:last-child { border-bottom: 0; }
  .card:hover { background: var(--bg-hover); }
  .top { display: flex; align-items: center; gap: 8px; }
  .top .name { font-weight: 600; color: var(--heading); }
  .sum { color: var(--text-muted); font-size: .92em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  header { display: flex; align-items: center; gap: 4px; padding: 2px 0; }
  .back { flex: none; transform: rotate(180deg); }
  h3 { flex: 1; min-width: 0; margin: 0; font-size: 1.12em; font-weight: 650; color: var(--heading); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .does { display: flex; gap: 4px; padding: 6px 2px 2px; }
  .does button { flex: 1 1 auto; min-width: 0; padding: 0 5px; display: flex; align-items: center; justify-content: center; gap: 5px; height: 28px; border: 1px solid var(--border); border-radius: 7px; color: var(--text-muted); }
  .does button:hover { background: var(--bg-hover); color: var(--text); }
  .does .on { color: var(--accent); border-color: color-mix(in srgb, var(--accent) 45%, transparent); }

  section { margin-top: 12px; }
  .part { display: flex; align-items: center; gap: 6px; width: 100%; padding: 3px 8px; margin-bottom: 2px; border-bottom: 1px solid var(--border); font-weight: 600; color: var(--text-muted); }
  .part :global(svg) { margin-left: auto; color: var(--text-faint); opacity: 0; }
  .part:hover :global(svg), .part:focus-visible :global(svg) { opacity: 1; }
  .part:hover { color: var(--text); }
  .row { display: flex; align-items: center; gap: 8px; width: 100%; min-width: 0; height: 28px; padding: 0 8px; border-radius: 6px; color: var(--text); }
  .row:hover { background: var(--bg-hover); }
  .row.on { background: var(--accent-soft); color: var(--accent); }
  .hint { margin: 0; padding: 8px; color: var(--text-faint); line-height: 1.45; }
</style>
