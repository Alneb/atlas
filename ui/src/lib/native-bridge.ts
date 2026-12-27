// The phone app's bridge as the page sees it: whether this page runs in the app, and the few things the app does for it
// (print, sign in to a gate). The shell the app drives is native-shell.svelte.ts. No imports: anything may ask.

/** What the app injects (AtlasActivity's `addJavascriptInterface`); strings only, as the bridge requires. */
export interface Bridge {
  ready(): void;
  tabs(json: string): void;
  /** the phone's font size (1 = the default); older apps lack it */
  fontScale?(): string;
  /** "true" when a native plugin of the app opens this vault path (docs/refactor/REFACTOR-native-plugins.md) */
  nativeOpens?(path: string): string;
  openNative?(path: string): void;
  /** a service's gate, signed in in the app's own window and handed to the in-app core (service-signin.ts) */
  signInDoor?(url: string): void;
  /** the app's own readers with a place of their own (Books, Manga): `[{ plugin, title }]`, and opening one */
  /** a sideways fling on a place's page: "1" the next place of the bottom bar, "-1" the one before (place-swipe.ts) */
  swipe?(by: string): void;
  /** `atlas.signIn` in the app's own sign-in window (signin.ts) */
  signIn?(url: string, back: string): void;
  /** a PDF (base64) in Android's print dialog (SystemPrint.java) → "" or why not */
  print?(title: string, base64: string): string;
}

export const bridge = (globalThis as unknown as { AtlasNative?: Bridge }).AtlasNative;
export const nativeShell = { on: !!bridge };

/** The system's print dialog for a PDF's bytes (the phone's), or false when this app has none. */
export function nativePrint(title: string, bytes: Uint8Array): boolean | string {
  if (!bridge?.print) return false;
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return bridge.print(title, btoa(bin)) || true;
}
export const nativePrints = (): boolean => !!bridge?.print;

/** The app signs in to a service's gate itself (a browser tab can't hand its cookies over); false without that app. */
export function nativeSignInDoor(url: string): boolean {
  if (!bridge?.signInDoor) return false;
  bridge.signInDoor(url);
  return true;
}
