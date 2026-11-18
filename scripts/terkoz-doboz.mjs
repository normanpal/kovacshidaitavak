// A szövegelem tartalmi doboza (a térköz-ellenőrző mérése): a getBoundingClientRect
// border-boxából a keret és a padding levonva. Így a padding-gel megadott rés (pl. a
// függőleges vonal miatt) rés marad, nem ál-hiba. Önálló függvény: a mérés szövegként
// kapja meg a lapon (Runtime.evaluate), a teszt pedig közvetlenül (terkoz-doboz.test.mjs).
export function tartalmiDoboz(r, cs) {
  const n = (v) => parseFloat(v) || 0;
  const top = r.top + n(cs.borderTopWidth) + n(cs.paddingTop);
  const bottom = r.bottom - n(cs.borderBottomWidth) - n(cs.paddingBottom);
  return { top, bottom, height: Math.max(0, bottom - top) };
}

/** A címke/cím (a) és az alatta lévő elem (b) közti látható rés, tartalmi dobozok között. */
export function tartalmiRes(ra, csa, rb, csb) {
  return tartalmiDoboz(rb, csb).top - tartalmiDoboz(ra, csa).bottom;
}
