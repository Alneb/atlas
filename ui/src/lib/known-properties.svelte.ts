// The properties the vault's notes use and their commonest values (GET /api/properties/known, property_spec.rs `known`):
// what the properties panel completes from. Read once, again after half a minute when the panel asks.
import { api } from "./api";
import type { KnownProperty } from "./gen/KnownProperty";

type Variants = Awaited<ReturnType<typeof api.propertyVariants>>;
/** `variants`: a property's values written several ways (property_variants.rs), read with the known values. */
export const known = $state<{ list: KnownProperty[]; variants: Variants }>({ list: [], variants: [] });
let at = 0;

export function loadKnown(): void {
  if (Date.now() - at < 30_000) return;
  at = Date.now();
  void api.knownProperties().then((l) => { known.list = l; }, () => { at = 0; });
  void api.propertyVariants().then((v) => { known.variants = v; }, () => { /* an older core: no hint */ });
}

/** The other spellings of a value this property holds (a text, or a list's items) elsewhere in the vault, with how
 *  many notes use each: [] when it is written one way. */
export function otherSpellings(key: string, value: unknown): { value: string; notes: number }[] {
  const mine = (Array.isArray(value) ? value : [value]).filter((v): v is string => typeof v === "string").map((v) => v.trim());
  return known.variants
    .filter((g) => g.key === key && g.values.some((v) => mine.includes(v.value)))
    .flatMap((g) => g.values.filter((v) => !mine.includes(v.value)));
}

/** A property's known values, the commonest first. */
export const valuesOf = (key: string): string[] => known.list.find((p) => p.key === key)?.values ?? [];
