// What a note's editor adds to the shared base (create.ts): the live preview (live/live-preview.js + KaTeX) with
// Atlas's renderers, Obsidian's folds, list continuation, the typing aids and their completions, files pasted or
// dropped saved beside the note, and the settings-driven options (heading folds, typewriter scrolling).
import { basename, dirOf, shownName, wikilinkFor } from "../paths";
import { renameTo } from "../rename-file";
import { editingTitle, headingTitle, titleHeading } from "./heading-title";
import { noteHtml } from "./big-html";
import { attachFiles, takeFiles } from "../attach";
import { convertible, hasText, htmlToMarkdown } from "../html-to-md";
import { notePlaceAt } from "./math-context";
import { closeDisplayMath } from "./display-math";
import { wikilinkSource, slashSource, citeSource, citeApplies, taskSource, continueList, backspaceMarkup, taskShortForms, type TaskCompletion } from "./md-complete";
import { taskIconEl } from "../task-complete";
import { taskChips } from "./task-chips";
import { tickTaskLine } from "./task-tick";
import { settings } from "../settings.svelte";
import type { WorkspaceConfig } from "../types";
import { Prec, type EditorState, type Extension } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { foldGutter, foldNodeProp, foldKeymap } from "@codemirror/language";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import type { MarkdownConfig } from "@lezer/markdown";
import { obsidianMarkdown, AnyTaskStatus } from "./live/obsidian-syntax.js";
import { livePreview, bodyStart, redecorate } from "./live/live-preview.js";
import { equationLabelNow, equationTarget, linkText, noteEquations, numberedTex, refOf, texKey, type Equations } from "../equations";
import { doiLinkMark } from "../doi-links";
import { readText } from "../vault-files";
import { renderMathInto } from "../math";
import { highlightCode } from "../highlight";
import { blockHtml, inlineHtml } from "../markdown";
import { resolveLink, resolveOrBeside, vaultReady } from "../vault";
import { propertiesChip, propertiesElement } from "../properties";
import { blockHandles, blockKeys } from "./block-handles";
import { inlineProperties } from "./inline-properties.svelte";
import { propertySpec, watchPropertySpec } from "../property-spec.svelte";
import { blobUrlNow, warm, PLACEHOLDER } from "../raw";
import { hydrateRendered } from "../hydrate";
import { hydrateTables } from "./table-edit";
import { followLinksIn } from "../rendered-links";
import { hoverSync } from "./hover-sync";
import { mentions, entitySource } from "./mentions";
import { noteSuggestions } from "./suggest";
import { expressions } from "./expr";
import { mathPreview } from "./math-preview";
import { LOG_ENTRY, logLines } from "./log-lines";
import { pluginCompletions, pluginCompletionApplies } from "./plugin-hooks";
import { gatedCompletion, syncSource } from "./completion-gate";
import { completionTab } from "./tab-keys";
import { citing, mdSymbols } from "./completion-sources";
import { figureCaptions } from "./figure-captions";
import { watching } from "./watching";
import { draggedVault } from "../explorer/drag";
import { nearPaneEdge } from "../drop-edge";

// Fold like Obsidian: headings and lists only. lang-markdown makes every multi-line block foldable,
// which put arrows beside ordinary paragraphs; lists inside the frontmatter are YAML, not lists.
const listFold = (node: { from: number; to: number }, state: EditorState) =>
  node.from < bodyStart(state.doc) ? null : { from: state.doc.lineAt(node.from).to, to: node.to };
const obsidianFolds: MarkdownConfig = {
  props: [foldNodeProp.add({
    "Paragraph Blockquote FencedCode CodeBlock HTMLBlock Table BlockMath LinkReference CommentBlock ProcessingInstructionBlock": () => null,
    "BulletList OrderedList ListItem": listFold,
  })],
};

export function noteExtensions(path: string, viewRef: { view: EditorView | null }, onOpenLink?: (target: string) => void): { head: Extension; body: Extension } {
  const dir = dirOf(path);
  const isLog = () => {
    const logs = (settings.config?.log_dir ?? "notes/log").replace(/^\/+|\/+$/g, "");
    // logs at the vault's top: a day's note by its name, as the core reads one (captures.rs `log_day`)
    return logs ? path.startsWith(`${logs}/`) : /^\d{4}-\d{2}-\d{2}\.md$/.test(basename(path));
  };
  watchPropertySpec(); // the inline table's kinds; once for the app
  // one redraw per editor: the DOI lookups keep it to redraw this editor when the library changes (doi-links.ts)
  const redraw = () => viewRef.view?.dispatch({ effects: redecorate.of(null) });
  const resolveAttachment = (src: string): string => {
    if (/^(https?:|data:|blob:)/.test(src)) return src;
    const known = resolveLink(src, dir);
    const now = known && blobUrlNow(known);
    if (now) return now;
    // Fetch with the API header, then patch the <img> in place (a mutation inside a widget's
    // own DOM, which CodeMirror ignores — see ImageWidget in live-preview.js). A file that does
    // not exist gets an invalid src, so the widget swaps in its "missing" chip.
    const patch = (url: string) =>
      viewRef.view?.dom.querySelectorAll<HTMLImageElement>("img.cm-embed-image").forEach((img) => {
        if (img.alt === src) img.src = url;
      });
    void vaultReady().then(() => warm(resolveOrBeside(src, dir))).then(patch, () => patch("about:invalid"));
    return PLACEHOLDER;
  };
  // the note's numbered equations, once per text (lib/equations.ts)
  let eqs: { doc: unknown; of: Equations } | null = null;
  const equationsOf = (state: EditorState): Equations => {
    if (eqs?.doc !== state.doc) eqs = { doc: state.doc, of: noteEquations(state.doc.toString()) };
    return eqs.of;
  };
  const unmount = new WeakMap<HTMLElement, () => void>(); // a rendered block's views, per widget host
  const editableProps = inlineProperties(() => viewRef.view ?? null, (t) => onOpenLink?.(t)); // `[editor] properties = editable`
  // `[editor] properties = inline`: the read-only table becomes the editable rows while one is being edited
  let editingInline = false;
  const setEditingInline = (on: boolean) => {
    if (editingInline === on) return;
    editingInline = on;
    redraw();
  };
  /** The inline table: a click on a value (not on a link or a tag, which open) edits the properties in place. */
  const editOnClick = (table: HTMLElement): HTMLElement => {
    table.addEventListener("click", (e) => {
      const t = e.target as HTMLElement;
      if (e.button !== 0 || e.altKey || t.closest("a, .tag, .internal-link, .prop-error")) return;
      e.preventDefault();
      setEditingInline(true);
      // the rows are drawn on the next update: the clicked key's field (else the first) takes the keys
      const key = t.closest<HTMLElement>("[data-key]")?.dataset.key;
      requestAnimationFrame(() => {
        const rows = viewRef.view?.dom.querySelector<HTMLElement>(".cm-properties-edit");
        const field = (key && rows?.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"] input, [data-key="${CSS.escape(key)}"] textarea`)) || rows?.querySelector<HTMLElement>("input, textarea");
        field?.focus();
      });
    });
    table.title = "Click a value to edit the properties here (Alt+click: the YAML)";
    return table;
  };
  /** The editable rows of an `inline` note go back to the table when the text is clicked or Escape is pressed; a
   *  picker or menu the rows open (outside them, on the page) keeps them open. */
  const leaveOnExit = (host: HTMLElement) => {
    host.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); setEditingInline(false); viewRef.view?.focus(); } });
    host.addEventListener("focusout", () => setTimeout(() => {
      const now = document.activeElement;
      if (!host.isConnected || host.contains(now)) return;
      if (now && viewRef.view?.contentDOM.contains(now)) setEditingInline(false);
    }, 150));
  };
  const [liveField, liveKeys] = livePreview({
    renderMath: renderMathInto,
    highlightCode,
    resolveAttachment,
    linkResolves: (target: string) => target.trim().startsWith("#") || !!resolveLink(target, dir), // `#…`: this note
    // Obsidian's inline title: the file name above the first line (Settings → editor.inline_title)
    inlineTitle: (state) => {
      if (!(settings.config?.editor.inline_title ?? true)) return null;
      const name = shownName(path);
      // a note that opens with a `# heading` has its title there (a daily note showed two, the date and the day), also
      // while that heading is being edited (heading-title.ts renames after); the file's name is in the path bar
      if (titleHeading(state) || editingTitle(state)) return null;
      return { key: name, render: () => titleInput(path, name) };
    },
    inlineHtml: (source: string) => inlineHtml(source, dir) || null,
    toggleTask: tickTaskLine, // a box ticks as on Home: done date, next occurrence
    // the YAML between the fences: Obsidian's Properties table in the note (`inline`), the same rows as the panel
    // edited in place (`editable`), else one faint "Properties" line (`hidden`; `panel` edits them beside the note).
    // Keyed by mode + text, except the editable rows: never drawn again for a value (inline-properties.svelte.ts).
    noteProperties: (fm: string) => {
      const mode = settings.config?.editor.properties ?? "hidden";
      // `inline` is Obsidian's table to read until a value is clicked: then the same editable rows, until left
      if (mode === "editable" || (mode === "inline" && editingInline)) {
        editableProps.update(fm);
        const render = () => { const host = editableProps.render(fm); if (mode === "inline") leaveOnExit(host); return host; };
        return { key: `editable:${mode}:${propertySpec.version}`, render, release: editableProps.release };
      }
      const yaml = fm.replace(/^---\r?\n/, "").replace(/\r?\n(---|\.\.\.)\s*$/, "");
      return mode === "inline"
        ? { key: `inline:${propertySpec.version}:${fm}`, render: () => editOnClick(propertiesElement(yaml, dir, (t) => onOpenLink?.(t))) }
        : { key: `folded:${fm}`, render: () => propertiesChip(yaml) };
    },
    // a log entry with a file under it stays a timeline line, its embed a chip (log-lines.ts), not the reader's block
    blockHtml: (source: string, state: EditorState) => {
      if (isLog() && LOG_ENTRY.test(source)) return null;
      // display math (lib/equations.ts): its labels out, its number (counted over the whole note) drawn on it
      if (!/^[ \t>]*\$\$/.test(source)) return blockHtml(source, dir);
      return blockHtml(numberedTex(source, equationsOf(state).byTex.get(texKey(source))), dir);
    },
    linkLabel: (state: EditorState, target: string) => {
      const eq = equationTarget(target);
      if (!eq) return null;
      if (!eq[0]) return refOf(equationsOf(state), eq[1]) ?? null;
      const path = resolveLink(eq[0], dir);
      if (!path) return null;
      const n = equationLabelNow(path, eq[1], readText, () => viewRef.view?.dispatch({ effects: redecorate.of(null) }));
      return n ? linkText(eq[0], n) : null;
    },
    linkMark: (url: string) => doiLinkMark(url, redraw),
    hydrateBlock: (host: HTMLElement) => { unmount.set(host, hydrateRendered(host, path)); hydrateTables(host, viewRef); followLinksIn(host, path); },
    releaseBlock: (host: HTMLElement) => unmount.get(host)?.(), // the widget's DOM is gone for good (not a hidden tab)
  });
  return {
    head: liveKeys,
    body: [
      markdown({ base: markdownLanguage, extensions: [...obsidianMarkdown, obsidianFolds, AnyTaskStatus], addKeymap: false, htmlTagLanguage: noteHtml() }),
      Prec.high(keymap.of([{ key: "Enter", run: (v) => closeDisplayMath(v) || continueList(v) }, { key: "Backspace", run: backspaceMarkup }])),
      taskShortForms,
      liveField,
      figureCaptions(equationsOf),
      hoverSync(dir),
      expressions(path),
      headingTitle(path),
      mathPreview(() => settings.config?.editor.math_preview ?? true),
      taskChips(() => settings.config?.editor.task_chips ?? true),
      logLines(isLog),
      watching(),
      mentions,
      noteSuggestions(path),
      // paste / drop files → saved beside the note (editor.attachment_folder) and embedded
      EditorView.domEventHandlers({
        paste: (e, view) => {
          // a URL pasted over selected text makes a link (Obsidian)
          const url = e.clipboardData?.getData("text/plain").trim() ?? "";
          const sel = view.state.selection.main;
          if (!sel.empty && /^https?:\/\/\S+$/.test(url)) {
            e.preventDefault();
            const text = view.state.sliceDoc(sel.from, sel.to);
            view.dispatch({ changes: { from: sel.from, to: sel.to, insert: `[${text}](${url})` } });
            return true;
          }
          // a rich paste (a web page, Google Docs, Word) as Markdown, as Obsidian does (`[editor] paste_html`); never
          // in code or math, and not a picture alone (its file is pasted below)
          const html = e.clipboardData?.getData("text/html") ?? "";
          if ((settings.config?.editor.paste_html ?? true) && convertible(html) && notePlaceAt(view.state, sel.from).kind === "text"
            && (!e.clipboardData?.files.length || hasText(html))) {
            const md = htmlToMarkdown(html);
            if (md) {
              e.preventDefault();
              view.dispatch(view.state.replaceSelection(md), { userEvent: "input.paste", scrollIntoView: true });
              return true;
            }
          }
          const files = takeFiles(e);
          if (!files) return false;
          const at = view.state.selection.main.head;
          void files.then((f) => attachAt(view, path, f, at));
          return true;
        },
        drop: (e, view) => {
          // a file dragged from the explorer: its link where it was dropped (a picture shown: `![[…]]`), as Obsidian;
          // it used to come in as its bare path. A folder keeps the plain text.
          const v = draggedVault(e.dataTransfer);
          if (v && !v.dir && nearPaneEdge(e)) return true; // the dock opens it there, split (lib/drop-edge.ts): not a link too
          if (v && !v.dir) {
            e.preventDefault();
            const at = view.posAtCoords({ x: e.clientX, y: e.clientY }) ?? view.state.selection.main.head;
            const insert = wikilinkFor(v.path, { embed: true });
            view.dispatch({ changes: { from: at, insert }, selection: { anchor: at + insert.length } });
            view.focus();
            return true;
          }
          const files = takeFiles(e);
          if (!files) return false;
          const at = view.posAtCoords({ x: e.clientX, y: e.clientY }) ?? view.state.selection.main.head;
          void files.then((f) => attachAt(view, path, f, at));
          return true;
        },
      }),
      // Obsidian/Notion typing aids; each source checks its setting per call (live on/off)
      gatedCompletion([
        wikilinkSource(path),
        syncSource(slashSource),
        taskSource,
        { applies: (ctx) => citing() && citeApplies(ctx), answer: citeSource(true) },
        entitySource,
        { applies: (ctx) => pluginCompletionApplies(ctx, true), answer: pluginCompletions(path, true) },
        syncSource(mdSymbols),
      ], {
        icons: false,
        // a task field's row: the app's own icon before its plain name (no emoji in the list)
        addToOptions: [{ render: (c) => ("task" in c ? taskIconEl((c as TaskCompletion).task.icon) : null), position: 20 }],
        optionClass: (c) => ("task" in c ? "cm-task-row" : ""),
      }),
      completionTab,
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({ class: "markdown", spellcheck: "false" }),
      EditorView.editorAttributes.of({ class: "live-cm", "data-note": path }), // data-note: links resolve from here (lib/preview.ts)
    ],
  };
}

/** The files' embeds (lib/attach.ts) inserted at `at`, the caret after them. */
export async function attachAt(view: EditorView, notePath: string, files: File[], at: number): Promise<void> {
  const done = await attachFiles(notePath, files);
  if (!done.length) return;
  const insert = done.map((a) => a.embed).join("\n");
  view.dispatch({ changes: { from: at, insert }, selection: { anchor: at + insert.length } });
}

/** Settings-driven markdown options (heading folds); reconfigured live like codeOptions. */
export function mdOptions(c: WorkspaceConfig | null): Extension {
  return [
    (c?.editor.fold_headings ?? true) ? [foldGutter({ openText: "▾", closedText: "▸" }), keymap.of(foldKeymap)] : [],
    blockKeys,
    c?.editor.block_handles ? blockHandles : [],
    c?.editor.typewriter ? typewriter : [],
  ];
}

/** Typewriter scrolling: the caret's line stays at mid-height. Done with scroll margins, so CodeMirror's
 *  own scroll-into-view keeps the caret in a one-line band at the middle — one scroll per keystroke, in
 *  the same frame (a second, centring scroll a frame later made the text rattle). A click does not
 *  scroll; the padding lets the last lines reach the middle. */
const typewriter = [
  EditorView.scrollMargins.of((view) => {
    // a selection being made (a drag, Shift+arrows) keeps its end where it is: only a caret is held at mid-height
    if (!view.state.selection.main.empty) return null;
    // CodeMirror shows a tooltip only inside the editor less these margins: with a list open (completions, snippets,
    // a hover) the one-line band hid every list under the caret; while one is up the caret is not held mid-height
    if (view.dom.querySelector(".cm-tooltip")) return null;
    const m = Math.max(0, view.scrollDOM.clientHeight / 2 - view.defaultLineHeight);
    return { top: m, bottom: m };
  }),
  EditorView.theme({ ".cm-content": { paddingBottom: "50vh" } }),
];

/** The inline title as a field: the note's name, renamed in place — Enter (or leaving the field) renames the file,
 *  Esc puts the name back. A textarea grown to its text, so a long name wraps (an input cut it off on a phone). The editor ignores the widget's events (live-preview's InlineTitleWidget), so the field's
 *  keys and clicks are its own. */
function titleInput(path: string, name: string): HTMLElement {
  const h = document.createElement("textarea");
  h.className = "inline-title";
  h.value = name;
  h.rows = 1;
  // the box is as tall as the same words drawn under the field (editor.css): right from its first layout. A field made
  // taller by script grew after the editor had measured its lines, and a click landed one to three lines too low
  const box = document.createElement("div");
  box.className = "title-box";
  const fit = () => { box.dataset.words = `${h.value} `; };
  fit();
  box.append(h);
  h.addEventListener("input", () => { h.value = h.value.replace(/[\r\n]+/g, " "); fit(); }); // a name has no line breaks (a paste)
  h.spellcheck = false;
  h.setAttribute("aria-label", "The note's name: type to rename it");
  h.title = "The note's name: type here and press Enter to rename it";
  let done = false;
  const commit = () => {
    if (done) return;
    done = true;
    if (h.value.trim() && h.value.trim() !== name) void renameTo(path, h.value).then((ok) => { if (!ok) { h.value = name; fit(); } });
    else { h.value = name; fit(); }
  };
  h.addEventListener("focus", () => { done = false; });
  h.addEventListener("keydown", (e) => {
    e.stopPropagation(); // the app's keys (vim, shortcuts) stay out of the field
    if (e.key === "Enter") { e.preventDefault(); commit(); h.blur(); }
    else if (e.key === "Escape") { e.preventDefault(); done = true; h.value = name; fit(); h.blur(); }
  });
  h.addEventListener("blur", commit);
  // nothing dropped renames the note: a file dragged from the explorer onto the title wrote its name into it
  h.addEventListener("drop", (e) => e.preventDefault());
  return box;
}
