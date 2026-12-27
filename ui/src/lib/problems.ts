// The current file's list of errors and warnings, from its language server.
import { editors, lastEditorId } from "./registry";
import { toast } from "./state.svelte";

export function showProblems(): void {
  const id = lastEditorId();
  if (!id || !editors.get(id)?.showProblems()) toast("No problems list here", "Problems come from a language server: open a code file.");
}
