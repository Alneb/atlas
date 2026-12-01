<script lang="ts">
  // A plugin's face of a terminal tab (`atlas.terminal.face`, terminal-faces.svelte.ts): its view module mounted in the
  // tab over the terminal, with the tab's link (`atlas.pane.terminal`) to type into the program running there. Mounted
  // once per tab and face and kept while the terminal shows (hidden), so switching back and forth is instant and the
  // face keeps its scroll and its half-typed prompt. Load errors are shown, never swallowed.
  import { onMount } from "svelte";
  import { errText } from "../lib/text";
  import { loadView, pluginApi } from "../lib/plugins.svelte";
  import { paneScope, plugins } from "../lib/plugin-registry.svelte";
  import { logPlugin } from "../lib/plugin-log.svelte";
  import type { TerminalFace } from "../lib/terminal-faces.svelte";
  import type { TerminalLink } from "../lib/plugin-api";

  let { face, link, arg, onclose }: { face: TerminalFace; link: TerminalLink; arg?: string; onclose: () => void } = $props();
  let host: HTMLDivElement;
  let error = $state("");

  onMount(() => {
    let cleanup: (() => void) | undefined;
    let gone = false;
    const scope = paneScope();
    const pane = { setDirty: () => {}, onSave: () => () => {}, onAnchor: () => () => {}, close: () => onclose(), terminal: link };
    void (async () => {
      try {
        const p = plugins.list.find((x) => x.id === face.plugin);
        if (!p) throw new Error(`no plugin "${face.plugin}"`);
        const mod = await loadView(p, face.view);
        if (gone) return;
        if (typeof mod.default !== "function") throw new Error("the module has no default export function (host, atlas) => …");
        const r = await mod.default(host, pluginApi(p, { arg, pane, hold: scope.hold }));
        if (gone) { if (typeof r === "function") r(); return; }
        cleanup = typeof r === "function" ? r : undefined;
      } catch (e) {
        error = `${face.view}: ${errText(e)}`;
        logPlugin(face.plugin, `terminal face “${face.id}”`, e);
      }
    })();
    return () => { gone = true; cleanup?.(); scope.release(); };
  });
</script>

<div class="face" data-face={face.plugin + ":" + face.id}>
  {#if error}<p class="error">{error}</p>{/if}
  <div class="body" bind:this={host}></div>
</div>

<style>
  .face { position: absolute; inset: 0; display: flex; flex-direction: column; min-height: 0; background: var(--bg); z-index: 4; }
  .body { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; }
  .error { margin: 12px 16px; color: var(--red); white-space: pre-wrap; }
</style>
