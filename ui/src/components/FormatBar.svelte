<script lang="ts">
  // The optional formatting bar above a note (`[editor] format_bar`): each button does what its key
  // does — the same functions (lib/editor/md-format.ts) — and hands the keyboard back to the text. Which buttons and
  // in what order: lib/editor/format-buttons.ts (`[editor] format_bar_buttons`, Settings → Writing).
  import type { EditorView } from "@codemirror/view";
  import { formatNote } from "../lib/editor/md-format";
  import { CALLOUT_TYPES, shownButtons, type FormatButton } from "../lib/editor/format-buttons";
  import { tipFor } from "../lib/keymap.svelte";
  import { popMenu } from "../lib/menu";
  import Icon from "./Icon.svelte";

  let { view }: { view: () => EditorView | null } = $props();
  const buttons = $derived(shownButtons());

  function run(b: FormatButton, e: MouseEvent) {
    const v = view();
    if (!v) return;
    if (b.kind === "callout" && !b.arg) {
      // the type chosen from a menu under the button, the text keeping its selection meanwhile
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      popMenu({ x: r.left, y: r.bottom + 2, items: CALLOUT_TYPES.map((t) => ({ label: t[0].toUpperCase() + t.slice(1), run: () => { formatNote(v, "callout", t); v.focus(); } })) }, () => v.focus());
      return;
    }
    if (b.kind === "heading" && !b.arg) {
      // Editing Toolbar's heading menu: a level, or back to normal text (the key, Ctrl+…, still cycles # → ## → ###)
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const levels = [{ label: "Normal text", hint: "", arg: "0" }, ...[1, 2, 3, 4, 5, 6].map((n) => ({ label: `Heading ${n}`, hint: "#".repeat(n), arg: String(n) }))];
      popMenu({ x: r.left, y: r.bottom + 2, items: levels.map((l) => ({ label: l.label, hint: l.hint || undefined, run: () => { formatNote(v, "heading", l.arg); v.focus(); } })) }, () => v.focus());
      return;
    }
    formatNote(v, b.kind, b.arg);
    v.focus();
  }
</script>

<div class="format-bar" role="toolbar" aria-label="Formatting" data-testid="format-bar">
  {#each buttons as b, i (b.id)}
    {#if i && buttons[i - 1].group !== b.group}<span class="gap"></span>{/if}
    <!-- mousedown is stopped so the text keeps its selection while the button is pressed -->
    <button onmousedown={(e) => e.preventDefault()} onclick={(e) => run(b, e)} aria-label={b.title} data-button={b.id}
      title={b.command ? tipFor(b.title, b.command) : b.title}><Icon name={b.icon} size={16} /></button>
  {/each}
</div>

<style>
  /* beside the Properties panel the bar is narrow: its buttons wrap to a second row rather than scroll */
  /* one height with the Properties panel's heading, so the two lines under them meet as one */
  .format-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; padding: 3px 10px; border-bottom: 1px solid var(--border); flex: none; box-sizing: border-box; min-height: calc(36px * var(--ui-scale, 1)); }
  button { display: grid; place-items: center; width: calc(30px * var(--ui-scale, 1)); height: calc(28px * var(--ui-scale, 1)); padding: 0; border-radius: var(--radius-sm); color: var(--text-muted); flex: none; }
  button:hover { background: var(--bg-hover); color: var(--text); }
  .gap { width: 1px; height: calc(16px * var(--ui-scale, 1)); margin: 0 6px; background: var(--border); flex: none; }
</style>
