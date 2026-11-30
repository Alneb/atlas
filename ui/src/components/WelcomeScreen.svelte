<script lang="ts">
  // The first screen of a fresh desktop Atlas: a view of its own, not a vault. Before any vault is known the desktop
  // app serves a placeholder folder (crates/atlas-app main.rs `vault_to_open`, marked by `.atlas/welcome-screen`), and
  // main.ts mounts this instead of the workspace there: no explorer, tabs or plugins of a folder nobody works in.
  // Its three doors (make, open, connect) and the vaults already known go through lib/vaults.ts, as the switcher does.
  import { onMount } from "svelte";
  import Icon from "./Icon.svelte";
  import Palette from "./Palette.svelte";
  import Toasts from "./Toasts.svelte";
  import { askFolder, askServer, vaultListing, type VaultEntry } from "../lib/vaults";
  import { app, paintTheme } from "../lib/state.svelte";

  let known = $state<VaultEntry[]>([]);
  onMount(() => {
    paintTheme(app.theme);
    document.title = "Welcome — Atlas";
    void vaultListing().then((l) => { known = l.entries.filter((e) => !e.current && !e.missing); }, () => {});
  });

  const DOORS = [
    { icon: "plus", title: "Create a vault", what: "A new folder for your notes, anywhere you like (~/Notes)", run: () => void askFolder(true), primary: true },
    { icon: "folder-open", title: "Open a folder", what: "Any folder of Markdown: an Obsidian vault opens as it is", run: () => void askFolder(false), primary: false },
    { icon: "server", title: "Connect to a server", what: "A vault your own Atlas server keeps", run: () => askServer(), primary: false },
  ] as const;
</script>

<main class="welcome-screen" data-testid="welcome-screen">
  <div class="card">
    <img class="logo" src="/apple-touch-icon.png" alt="" width="80" height="80" />
    <h1>Welcome to Atlas</h1>
    <p class="tag">Notes, papers, mail, calendars, code and terminals over one folder of plain files you own.</p>

    <div class="doors">
      {#each DOORS as d (d.title)}
        <button class="door" class:primary={d.primary} onclick={d.run}>
          <span class="ic"><Icon name={d.icon} size={20} /></span>
          <span class="t">{d.title}</span>
          <span class="w">{d.what}</span>
        </button>
      {/each}
    </div>

    {#if known.length}
      <h2>Your vaults</h2>
      <ul class="known">
        {#each known as v (v.path)}
          <li><button onclick={v.go} title={v.path}><Icon name={v.kind === "server" ? "server" : "folder"} size={15} /><span class="n">{v.name}</span><span class="p">{v.path}</span></button></li>
        {/each}
      </ul>
    {/if}

    <p class="foot">A vault keeps its own settings and plugins in its <code>.atlas/</code> folder; you add features once it is open. <kbd>Ctrl+Alt+V</kbd> switches vaults later.</p>
  </div>
</main>
<Palette />
<Toasts />

<style>
  .welcome-screen { position: fixed; inset: 0; overflow: auto; display: grid; place-items: center; padding: 32px 16px; box-sizing: border-box;
    background: radial-gradient(1200px 600px at 50% -10%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%), var(--bg-app); color: var(--text); }
  .card { width: min(640px, 100%); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; }
  .logo { margin-bottom: 8px; filter: drop-shadow(0 6px 18px color-mix(in srgb, var(--accent) 30%, transparent)); }
  h1 { margin: 0; font-size: 2rem; font-weight: 700; color: var(--heading); letter-spacing: -0.01em; }
  .tag { margin: 0 0 22px; color: var(--text-muted); font-size: 1.02rem; max-width: 30em; }
  .doors { width: 100%; display: grid; gap: 10px; }
  .door { all: unset; box-sizing: border-box; cursor: pointer; display: grid; grid-template-columns: auto 1fr; grid-template-areas: "ic t" "ic w"; gap: 2px 14px; align-items: center;
    text-align: left; padding: 14px 18px; border: 1px solid var(--border); border-radius: 12px; background: var(--bg); transition: border-color 120ms, background 120ms, transform 120ms; }
  .door:hover { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 6%, var(--bg)); }
  .door:active { transform: translateY(1px); }
  .door:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .door .ic { grid-area: ic; width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent-strong, var(--accent)); }
  .door.primary { border-color: var(--accent); }
  .door.primary .ic { background: var(--accent); color: var(--accent-fg); }
  .door .t { grid-area: t; font-weight: 600; font-size: 1.02rem; color: var(--heading); }
  .door .w { grid-area: w; color: var(--text-muted); font-size: 0.9rem; }
  h2 { align-self: stretch; text-align: left; margin: 24px 0 4px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-faint); }
  .known { list-style: none; margin: 0; padding: 0; width: 100%; display: grid; gap: 2px; }
  .known button { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 8px; color: var(--text); }
  .known button:hover, .known button:focus-visible { background: var(--bg-hover); }
  .known .n { font-weight: 600; }
  .known .p { flex: 1; min-width: 0; text-align: right; color: var(--text-faint); font-size: 0.85rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: rtl; }
  .foot { margin: 26px 0 0; color: var(--text-faint); font-size: 0.85rem; max-width: 34em; }
  kbd { font-family: var(--font-mono); font-size: 0.85em; padding: 0 5px; border: 1px solid var(--border); border-radius: 4px; }
  code { font-family: var(--font-mono); font-size: 0.9em; }
</style>
