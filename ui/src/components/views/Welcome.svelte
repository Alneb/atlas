<script lang="ts">
  // The `welcome` block (Home.page's first row in a new vault): where the main functions are, each a button that runs
  // the same command as its key (shown beside it, so the key is learnt by using the button), and the release's plugins
  // one click from being installed. "Remove from Home" takes the block out of the home page's file, nothing else.
  import Icon from "../Icon.svelte";
  import type { IconName } from "../../lib/panes";
  import { allCommands, keysOf } from "../../lib/keymap.svelte";
  import { api } from "../../lib/api";
  import { errText } from "../../lib/text";
  import { toast } from "../../lib/state.svelte";
  import { installFrom, mayOf } from "../../lib/plugin-manage";
  import type { Available } from "../../lib/gen/Available";

  let { doc }: { doc?: string } = $props();

  /** The tour: what each does, in a line, and the command it runs. A command missing here (a phone) is left out. */
  const TOUR: { id: string; icon: IconName; title: string; what: string }[] = [
    { id: "ui.palette", icon: "command", title: "Commands", what: "Everything Atlas does, by name: type a few letters" },
    { id: "ui.quickOpen", icon: "file", title: "Open a file", what: "Any note, PDF or drawing, by a part of its name" },
    { id: "ui.search", icon: "search", title: "Search", what: "The words inside every note" },
    { id: "ui.note.new", icon: "file-text", title: "New note", what: "From a template, filed where it belongs" },
    { id: "ui.capture", icon: "inbox", title: "Capture", what: "A thought, a task or a link into today's log, without leaving what you do" },
    { id: "ui.sidePanel", icon: "panel-left", title: "Side panel", what: "Files, search, the outline and git, beside the page" },
    { id: "ui.libraries", icon: "library", title: "Libraries", what: "Papers, books, drawings, films: your collections" },
    { id: "ui.terminal.new", icon: "terminal", title: "Terminal", what: "A shell in the vault; AI agents run here too" },
    { id: "ui.settings", icon: "settings", title: "Settings", what: "Every option, with features to try on each page" },
  ];
  const known = new Set(allCommands().map((c) => c.id));
  const tour = TOUR.filter((t) => known.has(t.id));
  const run = (id: string) => void allCommands().find((c) => c.id === id)?.run();

  let offered = $state<Available[] | null>(null);
  let failed = $state("");
  let busy = $state(false);
  let query = $state("");
  /** The plugins ticked to install together (by id). */
  let chosen = $state<Set<string>>(new Set());
  const load = () => api.availablePlugins().then((a) => { offered = a.filter((p) => p.installed === undefined && p.runs_here).sort((x, y) => (x.tier === y.tier ? x.title.localeCompare(y.title) : x.tier === "stable" ? -1 : 1)); }, (e) => { failed = errText(e); });
  void load();

  const match = (p: Available) => { const q = query.trim().toLowerCase(); return !q || `${p.title} ${p.description ?? ""} ${p.id}`.toLowerCase().includes(q); };
  /** Stable first ("everyday": used daily, settings kept), then beta; each filtered by the search. */
  const groups = $derived(offered === null ? [] : [
    { title: "Everyday", hint: "used daily and holding up", items: offered.filter((p) => p.tier === "stable" && match(p)) },
    { title: "More to try", hint: "they work, and may still change", items: offered.filter((p) => p.tier !== "stable" && match(p)) },
  ].filter((g) => g.items.length));

  function toggle(id: string) {
    const next = new Set(chosen);
    if (next.has(id)) next.delete(id); else next.add(id);
    chosen = next;
  }

  /** Every ticked plugin, one after the other (each install reloads the plugin list); a failure says so and goes on. */
  async function installChosen() {
    if (!offered || !chosen.size) return;
    busy = true;
    for (const p of offered.filter((x) => chosen.has(x.id))) await installFrom(p.url);
    chosen = new Set();
    await load();
    busy = false;
  }

  /** The home page without this block: its `- [welcome]` row, or `welcome` in a row of several. */
  async function removeFromHome() {
    if (!doc) return;
    try {
      const f = await api.file(doc);
      const text = f.text.replace(/^[ \t]*- \[welcome\][ \t]*\n/m, "").replace(/\bwelcome,\s*|,\s*welcome\b/, "");
      if (text === f.text) { toast("Not removed", `Take the welcome block out of ${doc} by hand: it is not a row of its own there.`, "info"); return; }
      await api.putFile(doc, text, f.mtime);
    } catch (e) { toast("Not removed", errText(e), "error"); }
  }
</script>

<section class="welcome">
  <header>
    <h2>Getting started</h2>
    <p>Each button does what its key does: use the button a few times and the key comes on its own.</p>
  </header>
  <div class="tour">
    {#each tour as t (t.id)}
      <button class="stop" onclick={() => run(t.id)} data-command={t.id}>
        <Icon name={t.icon} size={18} />
        <span class="name">{t.title}</span>
        {#if keysOf(t.id)}<kbd>{keysOf(t.id)}</kbd>{/if}
        <span class="what">{t.what}</span>
      </button>
    {/each}
  </div>

  <div class="addhead">
    <h3>Add features</h3>
    {#if offered && offered.length > 6}<input class="find" type="search" placeholder="Filter: mail, calendar, books…" bind:value={query} aria-label="Filter the plugins" />{/if}
  </div>
  {#if failed}
    <p class="faint">The release's plugins could not be read ({failed}). Settings → Plugins → Install… takes a folder or an address too.</p>
  {:else if offered === null}
    <p class="faint">Reading the release's plugins…</p>
  {:else if offered.length === 0}
    <p class="faint">Every plugin of the release that runs here is installed. Settings → Plugins switches them on and off.</p>
  {:else}
    {#each groups as g (g.title)}
      <p class="group">{g.title} <span>· {g.hint}</span></p>
      <ul class="plugins">
        {#each g.items as p (p.id)}
          <li>
            <button class="plugin" class:on={chosen.has(p.id)} aria-pressed={chosen.has(p.id)} disabled={busy} onclick={() => toggle(p.id)} title={[p.description ?? p.title, mayOf(p.permissions, p.has_helper) && `May ${mayOf(p.permissions, p.has_helper)}.`].filter(Boolean).join("\n")}>
              <span class="pic"><Icon name={(p.icon ?? "plugin") as IconName} size={18} /></span>
              <span class="ptitle">{p.title}</span>
              <span class="check" aria-hidden="true">{#if chosen.has(p.id)}<Icon name="check" size={13} />{/if}</span>
              {#if p.description}<span class="pdesc">{p.description}</span>{/if}
            </button>
          </li>
        {/each}
      </ul>
    {:else}
      <p class="faint">No plugin matches “{query}”.</p>
    {/each}
    <div class="installbar">
      <span class="faint">{chosen.size ? `${chosen.size} chosen` : "Pick what you use; each can be switched off in Settings → Plugins."}</span>
      <button class="install" disabled={busy || !chosen.size} onclick={installChosen}>{busy ? "Installing…" : chosen.size > 1 ? `Install ${chosen.size}` : "Install"}</button>
    </div>
  {/if}
  {#if doc}<footer><button class="link" onclick={removeFromHome}>Remove this guide from {doc}</button></footer>{/if}
</section>

<style>
  .welcome { display: flex; flex-direction: column; gap: 12px; }
  header h2 { margin: 0; font-size: 1.15em; color: var(--heading); }
  header p { margin: 4px 0 0; color: var(--text-muted); }
  h3 { margin: 6px 0 0; font-size: .78em; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--text-faint); }
  .tour { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; }
  .stop { display: grid; grid-template-columns: auto 1fr auto; grid-template-areas: "icon name key" "what what what"; align-items: center; gap: 4px 8px;
    text-align: left; padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius, 8px); background: var(--bg); color: var(--text); cursor: pointer; }
  .stop:hover { border-color: var(--accent); background: var(--accent-soft); }
  .stop :global(svg) { grid-area: icon; color: var(--accent); }
  .name { grid-area: name; font-weight: 600; }
  kbd { grid-area: key; font-family: var(--font-mono); font-size: .78em; padding: 1px 6px; border: 1px solid var(--border); border-radius: 5px; color: var(--text-muted); background: var(--bg-alt); white-space: nowrap; }
  .what { grid-area: what; color: var(--text-muted); font-size: .9em; line-height: 1.35; }
  .addhead { display: flex; align-items: center; gap: 12px; margin-top: 6px; }
  .addhead h3 { margin: 0; }
  .find { margin-left: auto; width: min(260px, 50%); padding: 4px 10px; font: inherit; font-size: .88em; color: var(--text); background: var(--bg); border: 1px solid var(--border); border-radius: 6px; }
  .find:focus { outline: none; border-color: var(--accent); }
  .group { margin: 4px 0 0; font-weight: 600; font-size: .9em; color: var(--heading); }
  .group span { font-weight: 400; color: var(--text-faint); }
  .plugins { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 8px; }
  .plugin { all: unset; box-sizing: border-box; width: 100%; height: 100%; cursor: pointer; display: grid; grid-template-columns: auto 1fr auto; grid-template-areas: "pic title check" "desc desc desc";
    align-items: center; gap: 4px 10px; padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius, 8px); background: var(--bg); }
  .plugin:hover { border-color: var(--accent); }
  .plugin:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
  .plugin.on { border-color: var(--accent); background: var(--accent-soft); }
  .plugin:disabled { opacity: .6; cursor: default; }
  .pic { grid-area: pic; width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; background: var(--bg-alt); color: var(--accent); }
  .ptitle { grid-area: title; font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .check { grid-area: check; width: 18px; height: 18px; border-radius: 5px; border: 1.5px solid var(--border-strong, var(--border)); display: grid; place-items: center; box-sizing: border-box; color: var(--accent-fg); }
  .plugin.on .check { background: var(--accent); border-color: var(--accent); }
  .pdesc { grid-area: desc; color: var(--text-muted); font-size: .86em; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .installbar { position: sticky; bottom: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0 2px; background: var(--bg); }
  .install { padding: 6px 16px; border-radius: 6px; background: var(--accent); color: var(--accent-fg); border: none; cursor: pointer; font-weight: 600; }
  .install:disabled { opacity: .5; cursor: default; }
  .faint { margin: 0; color: var(--text-faint); }
  footer { display: flex; justify-content: flex-end; }
  .link { background: none; border: none; color: var(--text-faint); cursor: pointer; font-size: .85em; text-decoration: underline; }
  .link:hover { color: var(--text); }
</style>
