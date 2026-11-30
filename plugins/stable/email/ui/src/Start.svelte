<script lang="ts">
  // The pane with no account yet: the ways in, the easiest first. Thunderbird's profile is read at once (the engine's
  // `thunderbird`, read-only): when it has accounts, one button brings them over (the import dialog, which adds each as
  // a card and says what is left: a sign-in, a password). Then Google and Microsoft, which make the card their Settings
  // preset makes and start its sign-in at once, and any other server, which opens Settings → Email.
  import { onMount } from "svelte";
  import { call, type PluginApi } from "./api";
  import { openThunderbird } from "./rules-host";
  import { signin } from "./signin";
  import Icon from "./Icon.svelte";

  type Found = { user: string; name: string };
  let { atlas }: { atlas: PluginApi } = $props();
  let found = $state<Found[] | null>(null);

  onMount(() => {
    call<{ accounts: Found[] }>(atlas, "thunderbird").then((r) => (found = r.accounts ?? []), () => (found = []));
  });

  const importDialog = () => openThunderbird(atlas);
  const settings = () => atlas.plugin.openSettings();
  let error = $state("");
  // Gmail, Outlook: the card the Settings preset would make (the same values), saved, then its sign-in at once — the
  // provider's page in the browser, nothing to type here; the address is learnt from the sign-in
  async function provider(label: string, auth: "google" | "outlook") {
    error = "";
    const cards = ((atlas.plugin.settings.accounts as { name: string }[] | undefined) ?? []).filter((c) => c?.name);
    let name = label;
    for (let n = 2; cards.some((c) => c.name === name); n++) name = `${label} ${n}`;
    try {
      const card = { name, auth, flow: "automatic" };
      await atlas.plugin.saveSettings({ accounts: [...cards, card] });
      // the card itself, not its name: the dialog may read the settings from before this save, and then would not know
      // the account is Google's (it would offer Microsoft's page)
      signin(atlas, card);
    } catch (e) {
      error = String((e as Error).message ?? e);
    }
  }
  const names = (f: Found[]) => f.slice(0, 3).map((a) => a.user || a.name).join(", ") + (f.length > 3 ? ` and ${f.length - 3} more` : "");
</script>

<div class="start" data-testid="email-start">
  <Icon name="mail" size={28} />
  <h2>Add your mail</h2>
  {#if found?.length}
    <button class="atlas-btn primary big" onclick={importDialog} data-testid="email-import-thunderbird">
      Import {found.length} account{found.length === 1 ? "" : "s"} from Thunderbird
    </button>
    <p class="faint">{names(found)}: servers and sign-in kind come over; you then sign in or type the password once.</p>
  {/if}
  <div class="ways">
    <button class="atlas-btn" onclick={() => void provider("Gmail", "google")}>Sign in with Google</button>
    <button class="atlas-btn" onclick={() => void provider("Outlook", "outlook")}>Sign in with Microsoft</button>
    <button class="atlas-btn" onclick={settings}>Another server (IMAP)…</button>
    {#if found && !found.length}<button class="atlas-btn" onclick={importDialog}>From Thunderbird…</button>{/if}
  </div>
  {#if error}<p class="error">{error}</p>{/if}
  {#if found === null}<p class="faint">Looking for Thunderbird…</p>{/if}
  <p class="faint">Mail stays on your servers; a conversation becomes a note only when you keep it.</p>
</div>

<style>
  .start { flex: 1; display: grid; align-content: center; justify-items: center; gap: 10px; padding: 30px; text-align: center; color: var(--text-muted); }
  h2 { margin: 0; font-size: 1.15em; font-weight: 600; color: var(--text); }
  p { margin: 0; max-width: 46ch; }
  .faint { color: var(--text-faint); font-size: .92em; }
  .error { color: var(--red); }
  .ways { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
  .big { padding: 0 16px; min-height: 34px; font-weight: 600; }
</style>
