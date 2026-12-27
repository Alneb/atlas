<script lang="ts">
  // The login at an Authelia in front of a service or a server's vault (lib/signin-door.ts): name and password, then the
  // security key or a code. The core carries it out and asks the key (gate_login.rs): a web view cannot.
  import { onMount, tick } from "svelte";
  import Dialog from "./Dialog.svelte";
  import { errText } from "../lib/text";
  import { gate, wrongWords, type AtKey, type Login, type More, type Step } from "../lib/signin-door";

  let { login, core, site, onpage, onclose }: {
    login: Login; core: string;
    /** The address it opens. */
    site: string;
    /** The login's own web page instead. */
    onpage: () => void; onclose: () => void;
  } = $props();

  let user = $state(""), password = $state(""), code = $state("");
  let remember = $state(true);
  let more = $state<More>();
  /** A code or the password is typed instead of using the key. */
  let types = $state(false);
  let busy = $state(false);
  let at = $state<AtKey>("looking");
  let problem = $state("");
  let field = $state<HTMLInputElement>();
  const typed = $derived(!!more && (more.code || more.password));

  onMount(() => { field?.focus(); });
  /** Counts the steps: the answer of one that was left for another way is not shown. */
  let turn = 0;

  async function go(step: Step): Promise<void> {
    const mine = ++turn;
    busy = true; problem = "";
    let asksKey = false;
    try {
      const after = await gate.step(core, login.id, step);
      if (mine !== turn) return;
      if (after.kind === "open") return onclose();
      if (after.kind === "wrong") problem = wrongWords(after, step.step, login.host);
      else {
        more = after; types = !after.key;
        asksKey = after.key && (after.prefers_key || !after.code);
      }
    } catch (e) { if (mine === turn) problem = errText(e); }
    if (mine !== turn) return;
    busy = false;
    if (asksKey) return byKey();
    await tick();
    field?.focus();
  }

  async function byKey(): Promise<void> {
    at = "looking";
    const look = setInterval(() => void gate.atKey(core, login.id).then((a) => { at = a; }, () => { /* the step says what failed */ }), 400);
    try { await go({ step: "key" }); } finally { clearInterval(look); }
  }

  function first(e: SubmitEvent): void {
    e.preventDefault();
    void go({ step: "password", user, password, remember });
  }
  function second(e: SubmitEvent): void {
    e.preventDefault();
    void go(more?.code ? { step: "code", code } : { step: "second_password", password });
  }
  function other(): void {
    if (types) { types = false; void byKey(); return; }
    turn++; // the key's wait is left; the next step calls it off in the core
    busy = false; problem = ""; types = true;
    void tick().then(() => field?.focus());
  }
  function leave(): void { turn++; gate.cancel(core, login.id); onclose(); }
  function page(): void { leave(); onpage(); }
</script>

<Dialog label="Sign in to {site}" onclose={leave} testid="gate-login">
  <div class="gate">
    <h2>{more ? "One more step" : `Sign in to ${site}`}</h2>
    <p class="host">at <b>{login.host}</b></p>
    {#if !more}
      <form onsubmit={first}>
        <label>User name<input bind:this={field} bind:value={user} autocomplete="username" autocapitalize="off" spellcheck="false" required disabled={busy} /></label>
        <label>Password<input bind:value={password} type="password" autocomplete="current-password" required disabled={busy} /></label>
        <label class="check"><input type="checkbox" bind:checked={remember} disabled={busy} />Stay signed in</label>
        {#if problem}<p class="bad" role="alert">{problem}</p>{/if}
        <button class="btn primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    {:else if !more.key && !typed}
      <p>Your second step only works on the login's web page.</p>
    {:else if types}
      <form onsubmit={second}>
        {#if more.code}
          <label>One-time code<input bind:this={field} bind:value={code} inputmode="numeric" autocomplete="one-time-code" placeholder="123456" required disabled={busy} /></label>
        {:else}
          <label>Password<input bind:this={field} bind:value={password} type="password" autocomplete="current-password" required disabled={busy} /></label>
        {/if}
        {#if problem}<p class="bad" role="alert">{problem}</p>{/if}
        <button class="btn primary" disabled={busy}>{busy ? "Checking…" : "Continue"}</button>
      </form>
    {:else}
      {#if problem}<p class="bad" role="alert">{problem}</p>{/if}
      <button type="button" class="btn primary" class:waits={busy} disabled={busy} onclick={() => void byKey()}>
        <span aria-live="polite">{!busy ? "Use your security key" : at === "touch" ? "Touch your key" : "Plug in your key"}</span>
      </button>
    {/if}
    <div class="ways">
      {#if more?.key && typed}
        <button type="button" class="link" onclick={other}>{types ? "Use your security key" : more.code ? "Use a code" : "Use your password"}</button>
      {/if}
      <button type="button" class="link" onclick={page}>Use the web page</button>
      <button type="button" class="link" onclick={leave}>Cancel</button>
    </div>
  </div>
</Dialog>

<style>
  .gate { width: min(400px, 92vw); background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: 10px; padding: 18px; box-shadow: var(--shadow-pop); display: grid; gap: 12px; color: var(--text); }
  form { display: grid; gap: 12px; }
  h2, p { margin: 0; }
  h2 { font-size: calc(16px * var(--ui-scale, 1)); overflow-wrap: anywhere; }
  .host { color: var(--text-muted); font-size: calc(12.5px * var(--ui-scale, 1)); overflow-wrap: anywhere; }
  label { display: grid; gap: 5px; color: var(--text-muted); font-size: calc(12.5px * var(--ui-scale, 1)); }
  label.check { display: flex; align-items: center; gap: 8px; }
  input:not([type="checkbox"]) { font: inherit; font-size: calc(14px * var(--ui-scale, 1)); color: var(--text); background: var(--bg); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); padding: 7px 9px; }
  input:not([type="checkbox"]):focus { outline: none; border-color: var(--accent); }
  .btn { height: auto; min-height: 36px; display: grid; place-items: center; border: 1px solid var(--border-strong); padding: 4px 12px; border-radius: var(--radius-sm); }
  .btn:disabled { opacity: .6; }
  /* what the key waits for is the thing to read, not a button out of use */
  .btn.waits:disabled { opacity: 1; background: transparent; border-color: var(--accent); color: var(--text); }
  .bad { color: var(--red); font-size: calc(12.5px * var(--ui-scale, 1)); }
  .ways { display: flex; flex-wrap: wrap; gap: 14px; }
  .link { background: none; border: 0; padding: 2px 0; color: var(--text-muted); font-size: calc(12.5px * var(--ui-scale, 1)); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
  .link:hover { color: var(--text); }
</style>
