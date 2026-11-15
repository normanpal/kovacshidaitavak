// @ts-check
// Markdoc tables → Markdown (GFM) tables, as a Sätteri plugin (Astro's Markdown processor).
//
// The Keystatic text editor (fields.markdoc, extension "md") writes real Markdown,
// except tables: those it saves in Markdoc syntax, which Astro's Markdown does not know:
//
//   {% table %}
//   - Halfaj
//   - Legkisebb elvihető méret
//   ---
//   - Balin
//   - 45 cm
//   {% /table %}
//
// One "- " line per cell, "---" between rows, the first row is the header (cells may be
// empty). The plugin rewrites these blocks into pipe tables in the source and has the
// document re-parsed; documents without "{% table %}" are left alone.

const BLOKK = /^\{% table %\}[ \t]*\r?\n([\s\S]*?)\r?\n\{% \/table %\}[ \t]*$/gm;

/** @param {string} torzs The lines between the tags. */
function tabla(torzs) {
  /** @type {string[][]} */
  const sorok = [[]];
  for (const sor of torzs.split(/\r?\n/)) {
    if (/^-{3,}\s*$/.test(sor)) sorok.push([]);
    else if (/^[-*+](\s|$)/.test(sor)) sorok[sorok.length - 1].push(sor.replace(/^[-*+]\s?/, "").trim());
    // A cell's continuation line (indented): joined to the cell with a space.
    else if (/^\s+\S/.test(sor) && sorok.at(-1)?.length) {
      const s = /** @type {string[]} */ (sorok.at(-1));
      s[s.length - 1] += " " + sor.trim();
    }
  }
  const tele = sorok.filter((s) => s.length);
  if (!tele.length) return null;
  const n = Math.max(...tele.map((s) => s.length));
  const cella = (/** @type {string} */ c) => c.replace(/\|/g, "\\|");
  const sor = (/** @type {string[]} */ s) =>
    "| " + Array.from({ length: n }, (_, i) => cella(s[i] ?? "")).join(" | ") + " |";
  return [sor(tele[0]), sor(Array(n).fill("---")), ...tele.slice(1).map(sor)].join("\n");
}

/** Source with every Markdoc table block turned into a pipe table. @param {string} forras */
export function markdocTablakAtirasa(forras) {
  return forras.replace(BLOKK, (blokk, torzs) => tabla(torzs) ?? blokk);
}

/** Sätteri `mdastPlugins` entry: only joins the pipeline for documents with a table tag. */
export default function markdocTabla(/** @type {{ source: string }} */ { source }) {
  if (!source.includes("{% table %}")) return null;
  return {
    name: "markdoc-tabla",
    /** @type {(root: any, ctx: any) => void} */
    before(root, ctx) {
      ctx.replaceNode(root, { raw: markdocTablakAtirasa(ctx.source), mdxExpressions: false });
    },
  };
}
