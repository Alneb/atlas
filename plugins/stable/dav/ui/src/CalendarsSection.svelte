<script lang="ts">
  // Settings → Calendar, first thing on the page: one card per place calendars come from — the vault's own (.ics files),
  // each account (Google, Outlook, a CalDAV server) and each subscription — its calendars inside it with what is set per
  // calendar (shown in the pane, its colour, whether new events go to it: `calendar`, whether its events are deadlines:
  // `deadline_calendars`), and the card's own details, Test, Sync now and Remove. One "Add a calendar" offers every
  // kind. The `accounts` and `subscriptions` records are written here (their generated forms are hidden); an account's
  // app password goes to the plugin's secret store (`accounts.<name>.password`), never into the settings file.
  import { onMount } from "svelte";
  import type { SettingsSectionContext } from "../../../../../ui/src/lib/plugin-api";
  import { hueColor, localAccount, type Account, type Source } from "./api";

  type Secrets = { set(name: string, value: string): Promise<void>; has(name: string): Promise<boolean> };
  let { ctx, secrets, ask }: { ctx: SettingsSectionContext; secrets?: Secrets; ask: (question: string, opts: { ok: string; hint: string; danger: boolean }) => Promise<boolean> } = $props();
  const PALETTE = ["#3b82f6", "#0ea5e9", "#14b8a6", "#22c55e", "#eab308", "#f97316", "#ef4444", "#ec4899", "#a855f7", "#64748b"];
  type Card = Record<string, unknown> & { name?: string; server?: string; url?: string; user?: string; folder?: string; color?: string; refresh?: number };
  type Kind = "local" | "google" | "exchange" | "caldav" | "subscribe";
  /** A card of the list: an account or a subscription, with its calendars. */
  type Place = { key: string; sub: boolean; card: Card; kind: Kind; calendars: Source[]; error?: string | null };

  let sources = $state<Source[]>([]);
  let accounts = $state<Account[]>([]);
  let loading = $state(true);
  let error = $state("");
  let hidden = $state<string[]>([]);
  let colors = $state<Record<string, string>>({});
  let target = $state(""); // where new events go (`calendar`)
  let deadlines = $state<string[]>([]);
  let painting = $state<string | null>(null);
  let adding = $state(false);
  let kind = $state<Kind>("local");
  let f = $state({ name: "", address: "", url: "", user: "", password: "" });
  let editing = $state<string | null>(null); // the card whose details are open
  let d = $state<Card & { password?: string }>({});
  let busy = $state(false);
  let said = $state("");
  let tick = $state(0); // settings re-read

  function read() {
    const s = ctx.settings();
    hidden = ((s.hidden as string[] | undefined) ?? []).slice();
    colors = Object.fromEntries(((s.colors as string[] | undefined) ?? []).flatMap((l) => { const i = l.lastIndexOf(":"); return i > 0 ? [[l.slice(0, i).trim(), l.slice(i + 1).trim()]] : []; }));
    target = String(s.calendar ?? "");
    deadlines = ((s.deadline_calendars as string[] | undefined) ?? []).slice();
    tick++;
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

  const cards = () => { void tick; return ((ctx.settings().accounts as Card[] | undefined) ?? []); };
  const subs = () => { void tick; return ((ctx.settings().subscriptions as Card[] | undefined) ?? []); };
  const kindOf = (c: Card): Kind => (c.server === "local" ? "local" : c.server === "google" ? "google" : c.server === "exchange" ? "exchange" : "caldav");
  const LABEL: Record<Kind, string> = { local: "In the vault", google: "Google", exchange: "Outlook", caldav: "CalDAV", subscribe: "Subscription" };
  const subName = (s: Source) => s.id.replace(/^sub:/, "");

  // the vault's own first, then each account, then the subscriptions; a calendar whose card is gone last, on its own
  const places = $derived.by((): Place[] => {
    const out: Place[] = [];
    for (const c of cards()) {
      const k = kindOf(c);
      out.push({ key: `a:${c.name}`, sub: false, card: c, kind: k, calendars: sources.filter((s) => s.kind !== "ics" && s.account === c.name), error: accounts.find((a) => a.name === c.name)?.error });
    }
    out.sort((a, b) => Number(b.kind === "local") - Number(a.kind === "local"));
    for (const c of subs()) out.push({ key: `s:${c.name}`, sub: true, card: c, kind: "subscribe", calendars: sources.filter((s) => s.kind === "ics" && subName(s) === c.name) });
    const placed = new Set(out.flatMap((p) => p.calendars.map((s) => s.id)));
    const rest = sources.filter((s) => !placed.has(s.id));
    if (rest.length) out.push({ key: "other", sub: false, card: { name: "Other" }, kind: "caldav", calendars: rest });
    return out;
  });
  const writable = $derived(places.flatMap((p) => p.calendars).filter((s) => s.writable));
  function where(p: Place): string {
    if (p.kind === "local") return `.ics files in ${p.card.folder || "calendars"}/`;
    if (p.kind === "subscribe") return String(p.card.url ?? "");
    if (p.kind === "caldav") { try { return `${p.card.user ?? ""} · ${new URL(String(p.card.url)).host}`; } catch { return String(p.card.user ?? ""); } }
    return String(p.card.user ?? "");
  }

  const shown = (s: Source) => !hidden.includes(s.id) && !hidden.includes(s.name);
  const colorOf = (s: Source) => colors[s.id] ?? colors[s.name] ?? s.shown_color ?? s.color ?? hueColor(s.id);
  const isTarget = (s: Source) => target === s.id || target === s.name || (!target && s === writable[0]);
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
    deadlines = isDeadline(s) ? deadlines.filter((x) => x !== s.id && x !== s.name) : [...deadlines, s.id];
    void ctx.save({ deadline_calendars: deadlines });
  }

  /** A card name from what was typed: letters, digits, `. @ - _`, unique among the cards. */
  function cardName(from: string, taken: string[]): string {
    const base = from.trim().replace(/@.*$/, "").replace(/[^A-Za-z0-9.@_ -]+/g, "-").replace(/^[-. ]+|[-. ]+$/g, "") || "calendar";
    let n = base;
    for (let i = 2; taken.includes(n); i++) n = `${base}-${i}`;
    return n;
  }
  async function run(work: () => Promise<string>, after?: () => void) {
    busy = true; said = "";
    try { said = await work(); after?.(); read(); await load(); }
    catch (e) { said = `Not done: ${(e as Error)?.message ?? e}`; }
    finally { busy = false; }
  }
  function startAdd() { adding = !adding; editing = null; f = { name: "", address: "", url: "", user: "", password: "" }; said = ""; }
  const add = () => run(async () => {
    if (kind === "local") {
      const name = f.name.trim();
      if (!name) throw new Error("give it a name");
      const account = await localAccount(ctx.settings(), ctx.save);
      const r = (await ctx.call("new_calendar", { account, name }, 60)) as { path: string };
      return `“${name}” made: ${r.path}`;
    }
    if (kind === "subscribe") {
      const url = f.url.trim();
      if (!/^(https?|webcal):\/\//.test(url)) throw new Error("an address starting with https:// or webcal://");
      const name = cardName(f.name || new URL(url.replace(/^webcal:/, "https:")).hostname.split(".")[0], subs().map((c) => String(c.name)));
      await ctx.save({ subscriptions: [...subs(), { name, url }] });
      void ctx.call("refresh", { force: true }, 120).catch(() => {});
      return `Subscribed to “${name}”.`;
    }
    const all = cards();
    if (kind === "caldav") {
      if (!f.url.trim() || !f.user.trim()) throw new Error("give the server's address and your user name");
      const name = cardName(f.name || new URL(f.url.trim()).hostname.split(".")[0], all.map((c) => String(c.name)));
      if (f.password && secrets) await secrets.set(`accounts.${name}.password`, f.password);
      await ctx.save({ accounts: [...all, { name, server: "caldav", url: f.url.trim(), user: f.user.trim() }] });
      void ctx.call("refresh", { force: true }, 300).catch(() => {});
      return f.password ? `“${name}” added.` : `“${name}” added. Give its app password in its card (Details).`;
    }
    if (!f.address.includes("@")) throw new Error("give the account's address");
    const name = cardName(f.address, all.map((c) => String(c.name)));
    await ctx.save({ accounts: [...all, { name, server: kind, user: f.address.trim() }] });
    void ctx.call("refresh", { force: true }, 300).catch(() => {});
    return `“${name}” added: it signs in through the Email plugin's ${kind === "google" ? "Gmail" : "Outlook"} account of ${f.address.trim()}.`;
  }, () => (adding = false));

  function details(p: Place) {
    if (editing === p.key) { editing = null; return; }
    editing = p.key; adding = false; said = "";
    d = { ...p.card, password: "" };
  }
  /** The card as typed in its details: kept in its list, the app password to the secret store. */
  const saveCard = (p: Place) => run(async () => {
    const { password, ...card } = d;
    const clean = Object.fromEntries(Object.entries(card).filter(([, v]) => v !== "" && v !== undefined && v !== null));
    if (p.sub) await ctx.save({ subscriptions: subs().map((c) => (c.name === p.card.name ? clean : c)) });
    else {
      if (password && secrets) await secrets.set(`accounts.${p.card.name}.password`, String(password));
      await ctx.save({ accounts: cards().map((c) => (c.name === p.card.name ? clean : c)) });
    }
    void ctx.call("refresh", { force: true }, 300).catch(() => {});
    return `“${p.card.name}” saved.`;
  }, () => (editing = null));
  const test = (p: Place) => run(async () => {
    if (p.sub) {
      const r = (await ctx.call("test_subscription", { record: p.card }, 60)) as { summary: string };
      return `${p.card.name}: ${r.summary}`;
    }
    const record = editing === p.key ? { ...d } : { ...p.card };
    const r = (await ctx.call("test_account", { record }, 60)) as { ok: boolean; text: string };
    if (!r.ok) throw new Error(`${p.card.name}: ${r.text}`);
    return `${p.card.name}: ${r.text}`;
  });
  const sync = () => run(async () => {
    const r = (await ctx.call("refresh", { force: true }, 300)) as { errors: string[] };
    return r.errors.length ? r.errors.join("\n") : "Every account and subscription is up to date.";
  });
  const remove = (p: Place) => run(async () => {
    const what = p.kind === "local" ? "Its .ics files stay in the vault." : "Nothing on the server is touched.";
    // the app's own question: the desktop window has no `confirm()` (it answers a promise, which reads as yes)
    if (!(await ask(`Remove “${p.card.name}” from Atlas?`, { ok: "Remove", hint: what, danger: true }))) return "";
    if (p.sub) await ctx.save({ subscriptions: subs().filter((c) => c.name !== p.card.name) });
    else await ctx.save({ accounts: cards().filter((c) => c.name !== p.card.name) });
    return `“${p.card.name}” removed.`;
  }, () => (editing = null));
</script>

<div class="hub">
  {#if error}<p class="none">Calendars not read: {error}</p>
  {:else if loading && !sources.length && !places.length}<p class="none">Reading your calendars…</p>
  {:else if !places.length}
    <p class="none">No calendar yet. Make one in the vault (nothing to set up), or connect the calendar you already use.</p>
  {/if}

  {#each places as p (p.key)}
    <section class="place" aria-label="{p.card.name}">
      <header>
        <span class="kind k-{p.kind}">{LABEL[p.kind]}</span>
        <b class="pname">{p.card.name}</b>
        <span class="where" title={where(p)}>{where(p)}</span>
        {#if p.error}<span class="err" title={p.error}>! {p.error}</span>{/if}
        {#if p.key !== "other"}
          <span class="acts">
            <button class="link" disabled={busy} onclick={() => void test(p)}>Test</button>
            <button class="link" aria-expanded={editing === p.key} onclick={() => details(p)}>Details</button>
          </span>
        {/if}
      </header>
      {#if p.calendars.length}
        <ul class="cals">
          {#each p.calendars as s (s.id)}
            <li class:off={!shown(s)}>
              <input type="checkbox" checked={shown(s)} onchange={() => toggle(s)} aria-label="Show {s.name} in the pane" title="Shown in the pane" />
              <button class="sq" style:--c={colorOf(s)} aria-label="Colour of {s.name}" title="Colour" onclick={() => (painting = painting === s.id ? null : s.id)}></button>
              <span class="cname">{s.name}{#if s.error}<span class="err" title={s.error}> !</span>{/if}{#if !s.writable && s.kind !== "ics"}<small> · read-only</small>{/if}</span>
              <span class="opts">
                {#if s.writable}
                  <label class="opt" class:on={isTarget(s)} title="New events, invitations and agents' events go here unless they say otherwise">
                    <input type="radio" name="dav-target" checked={isTarget(s)} onchange={() => makeTarget(s)} />New events here
                  </label>
                {/if}
                <label class="opt" class:on={isDeadline(s)} title="Its events join dated tasks on Home's deadlines and the Deadlines page">
                  <input type="checkbox" checked={isDeadline(s)} onchange={() => toggleDeadline(s)} />Deadlines
                </label>
              </span>
              {#if painting === s.id}
                <span class="pal" role="radiogroup" aria-label="Colour of {s.name}">
                  {#each PALETTE as c (c)}<button class="pc" role="radio" aria-checked={colorOf(s) === c} aria-label={c} style:--c={c} onclick={() => paint(s, c)}></button>{/each}
                </span>
              {/if}
            </li>
          {/each}
        </ul>
      {:else if p.key !== "other"}
        <p class="none small">{p.error ? "Not reached yet." : p.kind === "local" ? "No calendar in it yet: add one with “Add a calendar”." : "No calendar read yet — Test it, or Sync now."}</p>
      {/if}
      {#if editing === p.key}
        <form class="form" onsubmit={(e) => { e.preventDefault(); void saveCard(p); }}>
          {#if p.kind === "caldav"}
            <label>Server address <input bind:value={d.url} placeholder="https://cloud.example.org/remote.php/dav/" /></label>
            <label>User name <input bind:value={d.user} /></label>
            <label>App password <input bind:value={d.password} type="password" placeholder="unchanged" autocomplete="new-password" /></label>
          {:else if p.kind === "google" || p.kind === "exchange"}
            <label>Address <input bind:value={d.user} type="email" /></label>
            <p>Signed in through the Email plugin's {p.kind === "google" ? "Gmail" : "Outlook"} account of this address.</p>
          {:else if p.kind === "local"}
            <label>Folder <input bind:value={d.folder} placeholder="calendars" /></label>
          {:else}
            <label>Address <input bind:value={d.url} /></label>
            <label>Fetch every (minutes) <input bind:value={d.refresh} type="number" min="5" placeholder="60" /></label>
          {/if}
          <label>Colour <input bind:value={d.color} placeholder="#hex for calendars without their own" /></label>
          <div class="row">
            <button class="atlas-btn primary" disabled={busy}>Save</button>
            <button type="button" class="atlas-btn" onclick={() => (editing = null)}>Cancel</button>
            <button type="button" class="atlas-btn danger" disabled={busy} onclick={() => void remove(p)}>Remove…</button>
          </div>
        </form>
      {/if}
    </section>
  {/each}

  <div class="adds">
    <button class="atlas-btn" class:primary={!places.length} aria-expanded={adding} onclick={startAdd}>+ Add a calendar</button>
    {#if places.some((p) => !p.sub && p.kind !== "local") || subs().length}<button class="atlas-btn" disabled={busy} onclick={() => void sync()}>Sync now</button>{/if}
  </div>

  {#if adding}
    <form class="form" onsubmit={(e) => { e.preventDefault(); void add(); }}>
      <div class="kinds" role="radiogroup" aria-label="Kind of calendar">
        <button type="button" role="radio" aria-checked={kind === "local"} class:on={kind === "local"} onclick={() => (kind = "local")}><b>In the vault</b><small>an .ics file, no account</small></button>
        <button type="button" role="radio" aria-checked={kind === "google"} class:on={kind === "google"} onclick={() => (kind = "google")}><b>Google Calendar</b><small>through Email's Gmail sign-in</small></button>
        <button type="button" role="radio" aria-checked={kind === "exchange"} class:on={kind === "exchange"} onclick={() => (kind = "exchange")}><b>Outlook / Microsoft 365</b><small>through Email's Outlook sign-in</small></button>
        <button type="button" role="radio" aria-checked={kind === "caldav"} class:on={kind === "caldav"} onclick={() => (kind = "caldav")}><b>CalDAV server</b><small>Nextcloud, RustiCal, iCloud, Fastmail…</small></button>
        <button type="button" role="radio" aria-checked={kind === "subscribe"} class:on={kind === "subscribe"} onclick={() => (kind = "subscribe")}><b>Subscribe by address</b><small>holidays, a seminar series</small></button>
      </div>
      {#if kind === "local"}
        <p>A calendar kept as a <code>.ics</code> file in the vault's <code>calendars/</code> folder: synced with the vault, readable by any calendar app.</p>
        <label>Name <input bind:value={f.name} placeholder="Personal" /></label>
      {:else if kind === "caldav"}
        <label>Server address <input bind:value={f.url} placeholder="https://cloud.example.org/remote.php/dav/" /></label>
        <label>User name <input bind:value={f.user} /></label>
        <label>App password <input bind:value={f.password} type="password" autocomplete="new-password" placeholder="made on the server, not your sign-in password" /></label>
        <label>Name (optional) <input bind:value={f.name} placeholder="home" /></label>
      {:else if kind === "subscribe"}
        <p>A public calendar by its address. Read-only.</p>
        <label>Address <input bind:value={f.url} placeholder="https://… .ics or webcal://…" /></label>
        <label>Name (optional) <input bind:value={f.name} placeholder="holidays" /></label>
      {:else}
        <label>Address <input bind:value={f.address} type="email" placeholder="you@example.org" /></label>
      {/if}
      <div class="row"><button class="atlas-btn primary" disabled={busy}>{kind === "local" ? "Make it" : kind === "subscribe" ? "Subscribe" : "Connect"}</button></div>
    </form>
  {/if}
  {#if said}<p class="said" role="status">{said}</p>{/if}
</div>

<style>
  .hub { display: flex; flex-direction: column; gap: 10px; }
  .place { border: 1px solid var(--border); border-radius: var(--radius-sm, 6px); background: var(--bg); padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  header { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; min-width: 0; }
  .kind { font-size: 0.72em; text-transform: uppercase; letter-spacing: .04em; color: var(--text-muted); border: 1px solid var(--border); border-radius: 999px; padding: 0 7px; }
  .k-local { color: var(--accent-strong, var(--accent)); border-color: color-mix(in srgb, var(--accent) 40%, var(--border)); }
  .pname { color: var(--text); }
  .where { color: var(--text-faint); font-size: 0.86em; min-width: 0; flex: 1 1 8em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .acts { display: flex; gap: 10px; margin-left: auto; }
  .link { all: unset; cursor: pointer; color: var(--accent-strong, var(--accent)); font-size: 0.88em; }
  .link:disabled { opacity: .5; cursor: default; }
  .link:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .cals { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
  .cals li { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 4px 0; border-top: 1px solid var(--border); min-width: 0; }
  .cals li:first-child { border-top: 0; }
  .cals li.off .cname { color: var(--text-faint); }
  .cname { flex: 1 1 8em; min-width: 0; color: var(--text); overflow-wrap: anywhere; }
  .cname small { color: var(--text-faint); }
  .opts { display: flex; gap: 6px; flex-wrap: wrap; }
  .opt { display: inline-flex; align-items: center; gap: 4px; font-size: 0.86em; color: var(--text-muted); border: 1px solid var(--border); border-radius: 999px; padding: 1px 8px 1px 4px; cursor: pointer; }
  .opt.on { color: var(--text); border-color: color-mix(in srgb, var(--accent) 50%, var(--border)); background: color-mix(in srgb, var(--accent) 10%, var(--bg)); }
  .opt input { margin: 0; }
  .err { color: var(--red); font-size: 0.88em; }
  .sq { all: unset; cursor: pointer; width: 12px; height: 12px; border-radius: 4px; background: var(--c); flex: none; }
  .sq:focus-visible, .pc:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .pal { display: flex; gap: 4px; flex-basis: 100%; padding-left: 26px; }
  .pc { all: unset; cursor: pointer; width: 16px; height: 16px; border-radius: 50%; background: var(--c); }
  .pc[aria-checked="true"] { box-shadow: 0 0 0 2px var(--bg-elev, var(--bg)), 0 0 0 4px var(--c); }
  .adds, .row { display: flex; gap: 8px; flex-wrap: wrap; }
  .form { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg-alt); }
  .form p { margin: 0; color: var(--text-muted); font-size: 0.92em; }
  .form label { display: flex; align-items: center; gap: 8px; color: var(--text-muted); flex-wrap: wrap; }
  .form input { flex: 1; min-width: 10em; padding: 4px 8px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); color: var(--text); font: inherit; }
  .kinds { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 6px; }
  .kinds button { all: unset; cursor: pointer; display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--bg); }
  .kinds button.on { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--bg)); }
  .kinds small { color: var(--text-faint); }
  .danger { color: var(--red); }
  .said { margin: 0; color: var(--text-muted); white-space: pre-line; }
  .none { color: var(--text-faint); margin: 4px 0; }
  .none.small { font-size: 0.88em; margin: 0; }
</style>
