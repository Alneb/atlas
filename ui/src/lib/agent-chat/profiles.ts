// An agent plugin's profiles (`[[agent]] profiles = "<records setting>"`, agent_terminals.rs `with_profile`): each card
// a `name` and the settings it changes. The same rule as the core's, for the page: the terminal + menu lists a profile
// as an agent of its own (`<plugin>/<id>@<name>`), and a profile tab's rendered view asks the plugin's helper with that
// profile's settings (its account folder: where its conversations are).

type Settings = Record<string, unknown>;

/** `<plugin>/<id>@<profile>` → [`<plugin>/<id>`, the profile or ""]. */
export function splitRef(ref: string): [string, string] {
  const at = ref.indexOf("@");
  return at < 0 ? [ref, ""] : [ref.slice(0, at), ref.slice(at + 1).trim()];
}

/** The profile cards' names, in their order (cards without a name left out). */
export function profileNames(settings: Settings, key: string | undefined): string[] {
  const cards = key ? settings[key] : undefined;
  return Array.isArray(cards) ? cards.map((c) => String((c as Settings)?.name ?? "").trim()).filter(Boolean) : [];
}

/** The settings a tab of `profile` runs with: the plugin's, the card's non-empty fields on top; an unknown profile (or
 *  none) is the plugin's own. */
export function withProfile(settings: Settings, key: string | undefined, profile: string): Settings {
  const cards = key ? settings[key] : undefined;
  const card = profile && Array.isArray(cards) ? (cards as Settings[]).find((c) => String(c?.name ?? "").trim() === profile) : undefined;
  if (!card) return settings;
  const out = { ...settings };
  for (const [k, v] of Object.entries(card)) {
    const empty = (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length) || v == null;
    if (k !== "name" && !empty) out[k] = v;
  }
  return out;
}
