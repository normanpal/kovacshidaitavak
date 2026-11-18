/**
 * Hungarian suffixes for numbers, by how the number is said (véglegesítés 4c). No
 * astro: imports, so `npm test` runs it on its own (src/utils/rag.test.ts).
 */

// The "-s" adjective suffix after the last word said: egy, kettő, három, négy, öt, hat,
// hét, nyolc, kilenc (1–9) and tíz, húsz, harminc, … kilencven (10–90).
const EGYES = ["", "es", "es", "as", "es", "ös", "os", "es", "as", "es"];
const TIZES = ["", "es", "as", "as", "es", "es", "as", "es", "as", "es"];

/** The suffix of "2027-es", "2028-as", "2035-ös", "2036-os", "2100-as", "2000-es". */
export function sRag(szam: number): string {
  const n = Math.abs(Math.trunc(szam));
  const egy = n % 10;
  const tiz = Math.floor(n / 10) % 10;
  const szaz = Math.floor(n / 100) % 10;
  if (egy) return EGYES[egy];
  if (tiz) return TIZES[tiz];
  if (szaz) return "as"; // száz
  return "es"; // ezer
}

/** "2027-es": a year with its suffix (the {következő szezon} marker). */
export const evRaggal = (ev: number) => `${ev}-${sRag(ev)}`;

/** The suffix of "2027-ben", "2028-ban", "2000-ben", "2100-ban" (same vowel rule as -s). */
export const banRag = (szam: number) => (/^[ao]/.test(sRag(szam)) ? "ban" : "ben");
