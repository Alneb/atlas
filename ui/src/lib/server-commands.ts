// The core's own commands run from the interface.
import { api } from "./api";
import { toast } from "./state.svelte";
import { errText } from "./text";

export async function runServerCommand(id: string, title: string): Promise<void> {
  try {
    const r = await api.cmd(id);
    if (r.ok) {
      const body = r.result === undefined || r.result === null ? undefined : typeof r.result === "string" ? r.result : JSON.stringify(r.result, null, 1);
      toast(title, body?.slice(0, 400), "success");
    } else toast(`${title} failed`, r.error, "error");
  } catch (err) {
    toast(`${title} failed`, errText(err), "error");
  }
}

/** Server built-ins that the UI fronts with a better interaction than a bare POST. */
export const serverBuiltinToUi: Record<string, string | null> = {
  capture: "ui.capture",
  open: "ui.quickOpen",
  today: "ui.today",
};
