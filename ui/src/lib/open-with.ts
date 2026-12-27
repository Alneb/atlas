// "Open with…": the views that can show a file, and which of them always does.
import { context } from "./context.svelte";
import { open, openPath } from "./nav";
import { extOf, openersFor, setDefaultOpener } from "./openers";
import { pick } from "./palette.svelte";
import { shownName } from "./paths";
import { settings } from "./settings.svelte";
import { toast } from "./state.svelte";
import { errText } from "./text";

/** Open with…: every view that can show the file, plus "always open .ext with…" (docs/guides/MALLEABLE.md R2). */
export function openWith(path?: string): void {
  const file = path ?? context.active?.path;
  if (!file) { toast("Open with…", "Open or select a file first."); return; }
  const ext = extOf(file);
  const views = openersFor(file);
  const custom = !!settings.config?.files.open_with?.[ext];
  pick({
    placeholder: `Open ${shownName(file)} with…`, tag: "Open with", icon: "file",
    items: [
      ...views.map((o) => ({ value: `once:${o.id}`, title: o.title, detail: o.isDefault ? "default" : "", icon: o.icon, section: "Open with" })),
      ...views.filter((o) => !o.isDefault).map((o) => ({ value: `always:${o.id}`, title: `Always open .${ext} with ${o.title}`, icon: o.icon, section: "Default" })),
      ...(custom ? [{ value: "always:", title: `Open .${ext} with Atlas's usual view again`, icon: "refresh" as const, section: "Default" }] : []),
    ],
    onpick: async (v) => {
      const [how, id] = [v.slice(0, v.indexOf(":")), v.slice(v.indexOf(":") + 1)];
      if (how === "always") {
        try { await setDefaultOpener(file, id || null); } catch (e) { toast("Not saved", errText(e), "error"); return; }
        openPath(file);
      } else {
        const o = views.find((x) => x.id === id);
        if (o) open(o.spec(file));
      }
    },
  });
}
