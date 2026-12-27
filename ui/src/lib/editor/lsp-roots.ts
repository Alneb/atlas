// The workspace root each language server was started on: set as lsp.ts connects, asked by whoever opens what it names.
import { LSPPlugin, type LSPClient } from "@codemirror/lsp-client";
import type { EditorView } from "@codemirror/view";

export const roots = new WeakMap<LSPClient, string>();

/** The workspace root URI of the server serving `view` (definitions under it open in a tab), else undefined. */
export const lspRoot = (view: EditorView): string | undefined => { const p = LSPPlugin.get(view); return p ? roots.get(p.client) : undefined; };
