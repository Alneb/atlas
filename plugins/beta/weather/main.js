// @ts-check
// The weather in Today's greeting: two chips — the sky, the temperature and the place; sunrise, sunset and the daylight left —
// from this plugin's helper (`now`, Open-Meteo: the words and the icon of the sky), asked again every half hour.
const EVERY = 30 * 60 * 1000;

/** @typedef {{ city?: string; country?: string; temperature?: string; condition?: string; min?: string; max?: string; feels_like?: string; humidity?: string; wind?: string; rain?: string; icon?: string; sunrise?: string; sunset?: string }} Weather */

/** "18:05" today → minutes from now (negative once past). @param {string} hhmm */
const minutesTo = (hhmm) => {
  const [h, m] = String(hhmm).split(":").map(Number);
  const at = new Date(); at.setHours(h, m, 0, 0);
  return Math.round((at.getTime() - Date.now()) / 60000);
};
/** @param {number} min */
const span = (min) => (min >= 60 ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}` : `${min} min`);

/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  if (!atlas.shell.greetingItem) return; // an older Atlas
  const es = String(atlas.plugin.settings.language ?? "en") === "es";
  /** @param {boolean} day */
  const sunIcon = (day) => (atlas.version >= 21 ? (day ? "sun" : "moon") : day ? "🌅" : "🌙"); // app icons since API 21
  const now = atlas.shell.greetingItem({ id: "now", text: "…", icon: "🌡", order: 10, title: es ? "El tiempo" : "The weather" });
  const sun = atlas.shell.greetingItem({ id: "sun", text: "", icon: sunIcon(true), order: 11 });
  sun.remove(); // shown once the times are known

  /** @type {ReturnType<NonNullable<typeof atlas.shell.greetingItem>> | null} */
  let sunChip = null;
  async function refresh() {
    /** @type {Weather} */
    let w;
    try { w = /** @type {Weather} */ (await atlas.helper.call("now", { settings: atlas.plugin.settings }, { timeout: 30 })); }
    catch { now.set(es ? "sin datos del tiempo" : "no weather", es ? "El servicio del tiempo no respondió" : "The weather service did not answer"); return; }
    const place = [w.city, w.country].filter(Boolean).join(", ");
    const text = [w.temperature, w.city].filter(Boolean).join(" · ");
    const detail = [w.condition, w.min && w.max && `${w.min} / ${w.max}`, w.feels_like && `${es ? "sensación" : "feels"} ${w.feels_like}`, w.humidity, w.wind, w.rain].filter(Boolean).join(" · ");
    now.remove();
    atlas.shell.greetingItem({ id: "now", text: text || (es ? "el tiempo" : "weather"), icon: w.icon ?? "🌡", order: 10, title: `${place}\n${detail}` });
    if (w.sunrise && w.sunset) {
      const left = minutesTo(w.sunset);
      const light = left > 0 ? ` · ${span(left)} ${es ? "de luz" : "of light"}` : "";
      sunChip?.remove();
      sunChip = atlas.shell.greetingItem({ id: "sun", text: `↑${w.sunrise} ↓${w.sunset}${light}`, icon: sunIcon(left > 0), order: 11,
        title: es ? "Salida y puesta del sol" : "Sunrise and sunset" });
    }
  }
  void refresh();
  // today's log gets its weather once it is there (not only after a capture)
  void atlas.helper.call("fill_today", { settings: atlas.plugin.settings }, { timeout: 30 }).catch(() => {});
  const t = setInterval(refresh, EVERY);
  return () => clearInterval(t);
}
