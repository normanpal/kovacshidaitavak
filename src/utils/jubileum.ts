/**
 * The Egyesület „50 év” cell (Norman, 2026. 11. 18.): before the 50th anniversary
 * „50 · év 2027-ben”, from that year on „[years since founding] · éve”. Shared by the
 * build and the browser (src/scripts/datumok.ts: data-jubileum). No astro: imports.
 */
import { banRag } from "./rag.ts";

export const JUBILEUM = 50;

export function jubileum(alapitas: number, maiEv: number) {
  const ev = alapitas + JUBILEUM;
  return maiEv < ev
    ? { ertek: String(JUBILEUM), cim: `év ${ev}-${banRag(ev)}` }
    : { ertek: String(maiEv - alapitas), cim: "éve" };
}
