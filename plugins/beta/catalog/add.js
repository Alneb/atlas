// "Add to the catalog…" as a dialog (atlas.openDialog with view "add.js"): the collections block's own form (addBox),
// its card and its choices in one place; the note added, or the one already there, is opened and the dialog closed.
// @ts-check
/** @typedef {import("../../../ui/src/lib/plugin-api").PluginApi} Atlas */
import { addBox } from "./main.js";

/** @param {HTMLElement} host @param {Atlas} atlas */
export default function mount(host, atlas) {
  host.style.cssText = "padding: 16px; overflow: auto; height: 100%; box-sizing: border-box; background: var(--bg); color: var(--text);";
  const box = addBox(atlas, { text: String(atlas.arg ?? ""), ondone: (/** @type {string} */ path) => { atlas.open(path); atlas.pane.close(); } });
  host.append(box);
  box.input.focus();
}
