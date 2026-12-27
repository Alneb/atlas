// The keys typed while a pane just opened is still loading: held for it, not lost to whatever had the focus.
import { superOf } from "./keys";

const holders = new Set<object>();
/** Whether a pane being opened is waiting for the focus: nothing else may take it meanwhile (Home's capture box, which
 *  takes it when Home shows, got a letter of the search typed as the app started). */
export const holdingKeys = (): boolean => holders.size > 0;

/** Swallows plain characters typed until `release`, then types them into the given text box
 *  (dropped if it is not one: better lost than typed into another note). */
export function holdKeys(): { release(into: EventTarget | Element | null): void } {
  let text = "";
  const me = {};
  holders.add(me);
  const end = () => { holders.delete(me); window.removeEventListener("keydown", grab, true); };
  // the focus the shortcut was pressed in (Home's capture box): keys typed there now are the new pane's
  const before = document.activeElement;
  const grab = (e: KeyboardEvent) => {
    if (e.key.length !== 1 || e.ctrlKey || superOf(e) || e.altKey) return;
    // a text field focused since (the palette, opened while the pane loads): the keys are its
    const a = document.activeElement as HTMLElement | null;
    if (a && a !== before && (a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a.isContentEditable)) return;
    e.preventDefault();
    e.stopPropagation();
    text += e.key;
  };
  window.addEventListener("keydown", grab, true);
  const timer = setTimeout(end, 3000);
  return {
    release(box) {
      clearTimeout(timer);
      end();
      const t = text;
      text = ""; // once: the first release wins
      if (!t || !(box instanceof HTMLInputElement || box instanceof HTMLTextAreaElement)) return;
      box.setRangeText(t, box.selectionStart ?? box.value.length, box.selectionEnd ?? box.value.length, "end");
      box.dispatchEvent(new Event("input", { bubbles: true }));
    },
  };
}
