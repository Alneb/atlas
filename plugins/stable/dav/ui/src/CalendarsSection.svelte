<script lang="ts">
  // Settings → Calendar, first thing on the page: every calendar in one list — the vault's own (.ics files), each
  // account's and the subscriptions — with what is set per calendar: shown in the pane, its colour, whether new events
  // go to it (`calendar`), whether its events are deadlines (`deadline_calendars`). Below it the three ways to get one:
  // a new calendar in the vault (no account needed: the local account is made the first time), an account connected
  // (Google / Outlook through Email's sign-in; a CalDAV server, whose app password goes in its card further down),
  // a subscription by address. Everything is written through the section's ctx, so plugin settings stay the one truth.
  import { onMount } from "svelte";
  import type { SettingsSectionContext } from "../../../../../ui/src/lib/plugin-api";
  import { hueColor, localAccount, type Account, type Source } from "./api";

  let { ctx }: { ctx: SettingsSectionContext } = $props();
  const PALETTE = ["#3b82f6", "#0ea5e9", "#14b8a6", "#22c55e", "#eab308", "#f97316", "#ef4444", "#ec4899", "#a855f7", "#64748b"];
  type Card = Record<string, unknown> & { name?: string; server?: string };

  let sources = $state<Source[]>([]);
  let accounts = $state<Account[]>([]);
  let loading = $state(true);
  let error = $state("");
  let hidden = $state<string[]>([]);
  let colors = $state<Record<string, string>>({});
  let target = $state(""); // where new events go (`calendar`)
  let deadlines = $state<string[]>([]);
  let painting = $state<string | null>(null);
  // the "add" forms: which one is open, and what is typed in it
  let adding = $state<"" | "local" | "account" | "subscribe">("");
  let kind = $state<"google" | "exchange" | "caldav">("google");
  let f = $state({ name: "", address: "", url: "", user: "" });
  let busy = $state(false);
  let said = $state("");

  function read() {
    const s = ctx.settings();
    hidden = ((s.hidden as string[] | undefined) ?? []).slice();
    colors = Object.fromEntries(((s.colors as string[] | undefined) ?? []).flatMap((l) => { const i = l.lastIndexOf(":"); return i > 0 ? [[l.slice(0, i).trim(), l.slice(i + 1).trim()]] : []; }));
    target = String(s.calendar ?? "");
    deadlines = ((s.deadline_calendars as string[] | undefined) ?? []).slice();
  }
  async function load() {
    loading = true;
    try {
      const r = (await ctx.call("sources", {}, 30)) as { sources: Source[]; accounts: Account[] };
      sources = r.sources; accounts = r.accounts ?? []; error = "";
    } catch (e) { error = String((e as Error)?.message ?? e); }
    finally { loading = false; }
  }
  onMount(() => { read(); void load(); });

  const cards = () => ((ctx.settings().accounts as Card[] | undefined) ?? []);
  const serverOf = (account?: string) => String(cards().find((c) => c.name === account)?.server ?? "caldav");
  const LABEL: Record<string, string> = { local: "in the vault", google: "Google", exchange: "Outlook", caldav: "CalDAV" };
  function badge(s: Source): string {
    if (s.kind === "ics") return "subscription";
    const a = accounts.find((x) => x.name === s.account);
    return a?.local ? "in the vault" : `${LABEL[serverOf(s.account)] ?? "server"} · ${s.account}`;
  }
  // the vault's own first, then each account's, then the subscriptions
  const rows = $derived([...sources].sort((a, b) => rank(a) - rank(b)));
  function rank(s: Source): number { return s.kind === "ics" ? 2 : accounts.find((x) => x.name === s.account)?.local ? 0 : 1; }

  const shown = (s: Source) => !hidden.includes(s.id) && !hidden.includes(s.name);
  const colorOf = (s: Source) => colors[s.id] ?? colors[s.name] ?? s.shown_color ?? s.color ?? hueColor(s.id);
  const isTarget = (s: Source) => target === s.id || target === s.name || (!target && s === rows.find((r) => r.writable));
  const isDeadline = (s: Source) => deadlines.includes(s.id) || deadlines.includes(s.name);

  function toggle(s: Source) {
    hidden = shown(s) ? [...hidden, s.id] : hidden.filter((h) => h !== s.id && h !== s.name);
    void ctx.save({ hidden });
  }
  function paint(s: Source, c: string) {
    const next = Object.fromEntries(Object.entries(colors).filter(([k]) => k !== s.name));
    colors = { ...next, [s.id]: c };
    painting = null;
    void ctx.save({ colors: Object.entries(colors).map(([k, v]) => `${k}: ${v}`) });
  }
  function makeTarget(s: Source) { target = s.id; void ctx.save({ calendar: s.id }); }
  function toggleDeadline(s: Source) {
    deadlines = isDeadline(s) ? deadlines.filter((d) => d !== s.id && d !== s.name) : [...deadlines, s.id];
    void ctx.save({ deadline_calendars: deadlines });
  }

  /** A card name from what was typed: letters, digits, `. @ - _`, unique among the cards. */
  function cardName(from: string, taken: string[]): string {
    const base = from.trim().replace(/@.*$/, "").replace(/[^A-Za-z0-9.@_ -]+/g, "-").replace(/^[-. ]+|[-. ]+$/g, "") || "calendar";
    let n = base;
    for (let i = 2; taken.includes(n); i++) n = `${base}-${i}`;
    return n;
  }
  function open(which: typeof adding) { adding = adding === which ? "" : which; f = { name: "", address: "", url: "", user: "" }; said = ""; }
  async function run(work: () => Promise<string>) {
    busy = true; said = "";
    try { said = await work(); adding = ""; read(); await load(); }
    catch (e) { said = `Not done: ${(e as Error)?.message ?? e}`; }
    finally { busy = false; }
  }
  const newLocal = () => run(async () => {
    const name = f.name.trim();
    if (!name) throw new Error("give it a name");
    const account = await localAccount(ctx.settings(), ctx.save);
    const r = (await ctx.call("new_calendar", { account, name }, 60)) as { path: string };
    return `“${name}” made: ${r.path}`;
  });
  const connect = () => run(async () => {
    const all = cards();
    if (kind === "caldav") {
      if (!f.url.trim() || !f.user.trim()) throw new Error("give the server's address and your user name");
      const name = cardName(f.name || new URL(f.url.trim()).hostname.split(".")[0], all.map((c) => String(c.name)));
      await ctx.save({ accounts: [...all, { name, server: "caldav", url: f.url.trim(), user: f.user.trim() }] });
      return `“${name}” added. Now give its app password in its card under Accounts below (made on the server, not your sign-in password).`;
    }
    if (!f.address.includes("@")) throw new Error("give the account's address");
    const name = cardName(f.address, all.map((c) => String(c.name)));
    await ctx.save({ accounts: [...all, { name, server: kind, user: f.address.trim() }] });
    return `“${name}” added: it signs in through the Email plugin's ${kind === "google" ? "Gmail" : "Outlook"} account of ${f.address.trim()}.`;
  });
  const subscribe = () => run(async () => {
    const url = f.url.trim();
    if (!/^(https?|webcal):\/\//.test(url)) throw new Error("an address starting with https:// or webcal://");
    const subs = ((ctx.settings().subscriptions as Card[] | undefined) ?? []);
    const name = cardName(f.name || new URL(url.replace(/^webcal:/, "https:")).hostname.split(".")[0], subs.map((c) => String(c.name)));
    await ctx.save({ subscriptions: [...subs, { name, url }] });
    return `Subscribed to “${name}”.`;
  });
</script>

<div class="hub">
  {#if error}<p class="none">Calendars not read: {error}</p>
  {:else if loading && !sources.length}<p class="none">Reading your calendars…</p>
  {:else if !rows.length}
    <p class="none">No calendar yet. Make one in the vault (nothing to set up), or connect the calendar you already use.</p>
  {:else}
    <table>
      <thead><tr><th></th><th>Calendar</th><th>From</th><th title="New events, invitations and agents' events go here unless they say otherwise">New events</th><th title="Its events join dated tasks on Home's deadlines and the Deadlines page">Deadlines</th></tr></thead>
      <tbody>
        {#each rows as s (s.id)}
          <tr class:off={!shown(s)}>
            <td><input type="checkbox" checked={shown(s)} onchange={() => toggle(s)} aria-label="Show {s.name} in the pane" title="Shown in the pane" /></td>
            <td class="name">
              <button class="sq" style:--c={colorOf(s)} aria-label="Colour of {s.name}" title="Colour" onclick={() => (painting = painting === s.id ? null : s.id)}></button>
              <span>{s.name}</span>{#if s.error}<span class="err" title={s.error}> !</span>{/if}
              {#if painting === s.id}
                <span class="pal" role="radiogroup" aria-label="Colour of {s.name}">
                  {#each PALETTE as c (c)}<button class="pc" role="radio" aria-checked={colorOf(s) === c} aria-label={c} style:--c={c} onclick={() => paint(s, c)}></button>{/each}
                </span>
              {/if}
            </td>
            <td class="from">{badge(s)}{#if !s.writable && s.kind !== "ics"} · read-only{/if}</td>
            <td>{#if s.writable}<input type="radio" name="dav-target" checked={isTarget(s)} onchange={() => makeTarget(s)} aria-label="New events go to {s.name}" />{/if}</td>
            <td><input type="checkbox" checked={isDeadline(s)} onchange={() => toggleDeadline(s)} aria-label="{s.name} holds deadlines" /></td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}

  <div class="adds">
    <button class="atlas-btn" class:primary={!rows.length} aria-expanded={adding === "local"} onclick={() => open("local")}>+ New calendar in the vault</button>
    <button class="atlas-btn" aria-expanded={adding === "account"} onclick={() => open("account")}>+ Connect an account</button>
    <button class="atlas-btn" aria-expanded={adding === "subscribe"} onclick={() => open("subscribe")}>+ Subscribe by address</button>
  </div>

  {#if adding === "local"}
    <form class="form" onsubmit={(e) => { e.preventDefault(); void newLocal(); }}>
      <p>A calendar kept as a <code>.ics</code> file in the vault's <code>calendars/</code> folder: synced with the vault, readable by any calendar app. No account or server.</p>
      <!-- svelte-ignore a11y_autofocus -->
      <label>Name <input bind:value={f.name} placeholder="Personal" autofocus /></label>
      <button class="atlas-btn primary" disabled={busy || !f.name.trim()}>Make it</button>
    </form>
  {:else if adding === "account"}
    <form class="form" onsubmit={(e) => { e.preventDefault(); void connect(); }}>
      <div class="kinds" role="radiogroup" aria-label="Kind of account">
        <button type="button" role="radio" aria-checked={kind === "google"} class:on={kind === "google"} onclick={() => (kind = "google")}><b>Google Calendar</b><small>through Email's Gmail sign-in</small></button>
        <button type="button" role="radio" aria-checked={kind === "exchange"} class:on={kind === "exchange"} onclick={() => (kind = "exchange")}><b>Outlook / Microsoft 365</b><small>through Email's Outlook sign-in</small></button>
        <button type="button" role="radio" aria-checked={kind === "caldav"} class:on={kind === "caldav"} onclick={() => (kind = "caldav")}><b>CalDAV server</b><small>Nextcloud, RustiCal, iCloud, Fastmail…</small></button>
      </div>
      {#if kind === "caldav"}
        <label>Server address <input bind:value={f.url} placeholder="https://cloud.example.org/remote.php/dav/" /></label>
        <label>User name <input bind:value={f.user} /></label>
        <label>Name (optional) <input bind:value={f.name} placeholder="home" /></label>
      {:else}
        <label>Address <input bind:value={f.address} type="email" placeholder="you@example.org" /></label>
      {/if}
      <button class="atlas-btn primary" disabled={busy}>Connect</button>
    </form>
  {:else if adding === "subscribe"}
    <form class="form" onsubmit={(e) => { e.preventDefault(); void subscribe(); }}>
      <p>A public calendar by its address — holidays, a seminar series. Read-only.</p>
      <label>Address <input bind:value={f.url} placeholder="https://… .ics or webcal://…" /></label>
      <label>Name (optional) <input bind:value={f.name} placeholder="holidays" /></label>
      <button class="atlas-btn primary" disabled={busy || !f.url.trim()}>Subscribe</button>
    </form>
  {/if}
  {#if said}<p class="said" role="status">{said}</p>{/if}
</div>

<style>
  .hub { display: flex; flex-direction: column; gap: 10px; }
  table { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-weight: 500; font-size: 0.78em; color: var(--text-faint); padding: 2px 6px; white-space: nowrap; }
  td { padding: 4px 6px; border-top: 1px solid var(--border); vertical-align: middle; }
  tr.off .name span { color: var(--text-faint); }
  .name { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; color: var(--text); }
  .from { color: var(--text-muted); font-size: 0.88em; white-space: nowrap; }
  .err { color: var(--red); }
  .sq { all: unset; cursor: pointer; width: 12px; height: 12px; border-radius: 4px; background: var(--c); flex: none; }
  .sq:focus-visible, .pc:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .pal { display: flex; gap: 4px; flex-basis: 100%; }
  .pc { all: unset; cursor: pointer; width: 16px; height: 16px; border-radius: 50%; background: var(--c); }
  .pc[aria-checked="true"] { box-shadow: 0 0 0 2px var(--bg-elev, var(--bg)), 0 0 0 4px var(--c); }
  .adds { display: flex; gap: 8px; flex-wrap: wrap; }
  .form { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg-alt); }
  .form p { margin: 0; color: var(--text-muted); font-size: 0.92em; }
  .form label { display: flex; align-items: center; gap: 8px; color: var(--text-muted); }
  .form input { flex: 1; min-width: 0; padding: 4px 8px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text); font: inherit; }
  .form > .atlas-btn { align-self: flex-start; }
  .kinds { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 6px; }
  .kinds button { all: unset; cursor: pointer; display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); }
  .kinds button.on { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--bg)); }
  .kinds small { color: var(--text-faint); }
  .said { margin: 0; color: var(--text-muted); }
  .none { color: var(--text-faint); margin: 4px 0; }
</style>
