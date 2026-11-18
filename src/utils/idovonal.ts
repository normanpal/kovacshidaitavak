/**
 * The /tavak „Keletkezés” timeline: from the decade of the oldest lake to the decade after
 * this year. Shared by the build (TavakOsszevetes) and the browser (datumok.ts), so the axis
 * and „Ma” stay current without a new build.
 */

/** The first decade on the axis, e.g. 1976 → 1970. */
export const idovonalEleje = (legkorabbi: number) => Math.floor(legkorabbi / 10) * 10;

/** The last decade on the axis: the one after this year, e.g. 2026 → 2030, 2030 → 2040. */
export const idovonalVege = (maiEv: number) => Math.ceil((maiEv + 1) / 10) * 10;

/** A year's place on the axis in %. */
export const idovonalHely = (ev: number, tol: number, ig: number) => ((ev - tol) / (ig - tol)) * 100;
