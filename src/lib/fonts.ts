/**
 * Fonts are split into slices that overlap, and `document.fonts.load` fetches
 * every slice that has the sample character. This one is only in the Latin slice.
 */
const LATIN_ONLY = "\u02BC";

/** Every weight the windows use. */
const faces = [
  ["600", "--font-shippori"],
  ["400", "--font-zen"],
  ["500", "--font-zen"],
  ["700", "--font-zen"],
] as const;

/** Loads all weights, so that opening a window never shows a font swap. */
export function loadFonts(): Promise<unknown> {
  const styles = getComputedStyle(document.documentElement);
  return Promise.allSettled(
    faces.map(([weight, variable]) => document.fonts.load(`${weight} 1rem ${styles.getPropertyValue(variable)}`, LATIN_ONLY)),
  );
}
