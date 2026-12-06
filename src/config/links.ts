import "server-only";

/**
 * Where the sister site Musfir Play lives (header and footer links). MUSFIR_PLAY_URL overrides it, e.g. for a
 * staging copy; only full https:// links (or http://localhost while developing) are used.
 */
export function musfirPlayUrl(): string {
  const raw = (process.env.MUSFIR_PLAY_URL ?? "").trim();
  if (/^https:\/\/[^\s/]+/.test(raw) || /^http:\/\/localhost(:\d+)?(\/|$)/.test(raw)) return raw.replace(/\/+$/, "");
  return "https://musfirplay.com";
}
