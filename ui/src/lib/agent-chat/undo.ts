// The prompt box's own undo history (chat.ts). A textarea's built-in undo is lost whenever its value is set from code
// (a sent message clears the box, a completed `/command`, a queued message taken back), and WebKitGTK drops it then
// altogether, so Ctrl+Z did nothing there. This keeps the states itself: typing within a word merges into one step,
// a space, a new line, a paste or a change from code starts a new one; sending is a step too, so Ctrl+Z brings back
// what was just sent.

type Snap = { value: string; start: number; end: number };

/** Typing paused longer than this starts a new undo step even inside a word. */
const MERGE_MS = 1000;

export class PromptUndo {
  private past: Snap[];
  private future: Snap[] = [];
  private typedAt = 0;

  constructor(private box: HTMLTextAreaElement, private changed: () => void) {
    this.past = [this.snap()];
  }

  private snap(): Snap {
    return { value: this.box.value, start: this.box.selectionStart ?? 0, end: this.box.selectionEnd ?? 0 };
  }

  /** After the person changed the text (the input event). `typed`: one character typed (`InputEvent.data`), which
   *  merges with the step before while the word goes on. */
  record(typed?: string | null): void {
    const now = Date.now(), s = this.snap();
    const top = this.past[this.past.length - 1];
    if (top && top.value === s.value) return;
    const merge = typed != null && typed.length === 1 && !/\s/.test(typed) && now - this.typedAt < MERGE_MS && this.past.length > 1;
    if (merge) this.past[this.past.length - 1] = s; else this.past.push(s);
    if (this.past.length > 500) this.past.shift();
    this.typedAt = typed != null && typed.length === 1 ? now : 0;
    this.future = [];
  }

  /** Sets the text from code, as one undoable step. */
  set(value: string): void {
    if (value === this.box.value) return;
    this.box.value = value;
    this.box.setSelectionRange(value.length, value.length);
    this.typedAt = 0;
    this.record();
    this.changed();
  }

  undo(): boolean {
    if (this.past.length < 2) return false;
    this.future.push(this.past.pop()!);
    this.apply(this.past[this.past.length - 1]);
    return true;
  }

  redo(): boolean {
    const s = this.future.pop();
    if (!s) return false;
    this.past.push(s);
    this.apply(s);
    return true;
  }

  private apply(s: Snap): void {
    this.box.value = s.value;
    this.box.setSelectionRange(s.start, s.end);
    this.typedAt = 0;
    this.changed();
  }

  /** Ctrl+Z / Ctrl+Shift+Z / Ctrl+Y (Cmd on a Mac): handled here, never by the browser or the app. */
  key(e: KeyboardEvent): boolean {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.isComposing) return false;
    const k = e.key.toLowerCase();
    const redo = (k === "z" && e.shiftKey) || (k === "y" && !e.shiftKey);
    if (!redo && !(k === "z" && !e.shiftKey)) return false;
    e.preventDefault();
    e.stopPropagation();
    if (redo) this.redo(); else this.undo();
    return true;
  }
}
