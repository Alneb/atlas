// The note's properties edited in place (`[editor] properties = editable`), as Obsidian and Notion show them: the
// side panel's rows (PropertiesPanel.svelte, `inline`) mounted in the frontmatter's widget (live-preview.js).
// The widget is keyed by the mode alone, so a change of a value never draws it again (the field being typed in keeps
// its focus); the new frontmatter reaches the rows through this per-editor state instead. Every change is still one
// edit of the editor's text (frontmatter-edit.ts): undo and save as typing.
import { mount, unmount } from "svelte";
import type { EditorView } from "@codemirror/view";
import PropertiesPanel from "../../components/PropertiesPanel.svelte";

export interface InlineProperties {
  /** The rows for the frontmatter `fm` (its `---` lines included): a new host, or the text handed to the one shown. */
  render: (fm: string) => HTMLElement;
  /** The note's frontmatter now, for the rows already shown (called on every redraw of the decorations). */
  update: (fm: string) => void;
  /** The widget's element gone for good: its component unmounted. */
  release: (host: HTMLElement) => void;
}

/** One editor's editable properties; `view` is read when a row changes a value. */
export function inlineProperties(view: () => EditorView | null, onopen: (target: string) => void): InlineProperties {
  const state = $state({ text: "" });
  const apps = new WeakMap<HTMLElement, ReturnType<typeof mount>>();
  return {
    render(fm) {
      state.text = fm;
      const host = document.createElement("div");
      host.className = "cm-properties-edit";
      const app = mount(PropertiesPanel, {
        target: host,
        props: { get text() { return state.text; }, view, onopen, inline: true },
      });
      apps.set(host, app);
      return host;
    },
    update(fm) {
      if (state.text !== fm) state.text = fm;
    },
    release(host) {
      const app = apps.get(host);
      if (app) void unmount(app);
      apps.delete(host);
    },
  };
}
