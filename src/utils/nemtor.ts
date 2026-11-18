/**
 * Keeps the last two words of a short, large line together (slogan, H1, display lines,
 * H2s; Norman, 4d): the last space becomes a no-break space. Not for running text.
 * Only when the two words are short together (at most NEMTOR_MAX characters with the
 * space, e.g. „Valódi vizek.”): two long words kept together can be wider than a phone
 * column and get cut off („Sporthorgászatra tervezve.” at 375 px; Norman, 11. 18.).
 * A two-word line is left alone: there is no lone last word to save, joining would only
 * stop it from wrapping („Rendezett part.” in H1 at 320 px).
 * And only when the last word itself is short (at most NEMTOR_UTOLSO characters with its
 * punctuation): only a short word looks lonely on its own line; a long one is a line
 * of its own („Akik a vizet / gondozzák.”, as in the Figma; Norman, 11. 18.).
 * No astro: imports, so `npm test` runs it on its own (src/utils/nemtor.test.ts).
 */
export const NEMTOR_MAX = 16;
export const NEMTOR_UTOLSO = 7;

export function nemTor(s: string) {
  const t = s.trim();
  const m = t.match(/\S\s+(\S+)\s+(\S+)$/);
  if (!m || m[2].length > NEMTOR_UTOLSO || m[1].length + 1 + m[2].length > NEMTOR_MAX) return t;
  return t.replace(/\s+(\S+)$/, " $1");
}
