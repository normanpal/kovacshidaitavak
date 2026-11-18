/** `npm test` – nemTor joins the last two words only when they are short together. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { nemTor } from "./nemtor.ts";

const NB = " ";

test("short pair: joined", () => {
  assert.equal(nemTor("Komoly horgászat. Valódi vizek."), `Komoly horgászat. Valódi${NB}vizek.`);
  assert.equal(nemTor("Minden nap nyitva."), `Minden nap${NB}nyitva.`);
});

test("long pair: left alone", () => {
  assert.equal(nemTor("A BCM: sporthorgászatra tervezve."), "A BCM: sporthorgászatra tervezve.");
});

test("exactly 16 characters: joined; 17: not", () => {
  assert.equal(nemTor("x abcdefg hijklmno"), `x abcdefg${NB}hijklmno`); // 7 + 1 + 8 = 16
  assert.equal(nemTor("x abcdefgh hijklmno"), "x abcdefgh hijklmno"); // 17
});

test("one or two words: left alone, spaces trimmed", () => {
  assert.equal(nemTor("  Kapcsolat  "), "Kapcsolat");
  assert.equal(nemTor("Rendezett part."), "Rendezett part.");
  assert.equal(nemTor("Sporthorgászatra tervezve."), "Sporthorgászatra tervezve.");
});
