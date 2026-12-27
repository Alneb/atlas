// Today: the day drawn — the greeting's chips and the vault's map and areas (home.js), the top of a day's log
// (daily.js) — with one language for both. Block ids keep their names (`daily.header`, `home.map`, `home.areas`): notes
// already use them.
// @ts-check
import { registerDaily } from "./daily.js";
import { registerHome } from "./home.js";

/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  /** The setting's language; for `auto` the interface's own (English), so one page never speaks two. Always one `Intl`
   *  knows: a device's language may be a name it refuses ("C", "en_US.UTF-8"), and the day's header then failed to draw. */
  const lang = () => {
    const l = String(atlas.plugin.settings.language ?? "auto");
    try { return l === "auto" ? "en" : Intl.getCanonicalLocales(l.replace(/_/g, "-"))[0] ?? "en"; } catch { return "en"; }
  };
  registerDaily(atlas, lang);
  return registerHome(atlas, lang);
}
