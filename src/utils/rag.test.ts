/** `npm test` – the year suffix of the {következő szezon} marker (Norman, 4c). */
import { test } from "node:test";
import assert from "node:assert/strict";
import { evRaggal } from "./rag.ts";

const VART: Record<number, string> = {
  // Every year 2026–2040.
  2026: "2026-os",
  2027: "2027-es",
  2028: "2028-as",
  2029: "2029-es",
  2030: "2030-as",
  2031: "2031-es",
  2032: "2032-es",
  2033: "2033-as",
  2034: "2034-es",
  2035: "2035-ös",
  2036: "2036-os",
  2037: "2037-es",
  2038: "2038-as",
  2039: "2039-es",
  2040: "2040-es",
  // Round years.
  2050: "2050-es",
  2060: "2060-as",
  2070: "2070-es",
  2080: "2080-as",
  2090: "2090-es",
  2100: "2100-as",
  2000: "2000-es",
  2010: "2010-es",
  2020: "2020-as",
  2200: "2200-as",
  3000: "3000-es",
};

for (const [ev, vart] of Object.entries(VART)) {
  test(`${ev} → ${vart}`, () => assert.equal(evRaggal(Number(ev)), vart));
}
