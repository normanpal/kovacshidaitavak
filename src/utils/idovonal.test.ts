/** `npm test` – the /tavak timeline axis (Tavak T3: „Ma” refreshed in the browser). */
import { test } from "node:test";
import assert from "node:assert/strict";
import { idovonalEleje, idovonalVege, idovonalHely } from "./idovonal.ts";

test("the axis starts at the oldest lake's decade", () => {
  assert.equal(idovonalEleje(1976), 1970);
  assert.equal(idovonalEleje(1970), 1970);
});

test("the axis ends at the decade after this year", () => {
  assert.equal(idovonalVege(2026), 2030);
  assert.equal(idovonalVege(2029), 2030);
  assert.equal(idovonalVege(2030), 2040);
  assert.equal(idovonalVege(2031), 2040);
});

test("places on the axis", () => {
  assert.equal(idovonalHely(1970, 1970, 2030), 0);
  assert.equal(idovonalHely(2030, 1970, 2030), 100);
  assert.equal(idovonalHely(2000, 1970, 2030), 50);
});
