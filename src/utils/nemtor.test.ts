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
  assert.equal(nemTor("x abcdefgh hijklmn"), `x abcdefgh${NB}hijklmn`); // 8 + 1 + 7 = 16
  assert.equal(nemTor("x abcdefghi hijklmn"), "x abcdefghi hijklmn"); // 17
});

test("long last word (over 7 with punctuation): left alone, even if the pair is short", () => {
  assert.equal(nemTor("Akik a vizet gondozzák."), "Akik a vizet gondozzák."); // „gondozzák.” = 10
  assert.equal(nemTor("x ab abcdefg"), `x ab${NB}abcdefg`); // 7: joined
  assert.equal(nemTor("x ab abcdefgh"), "x ab abcdefgh"); // 8: not
});

test("one or two words: left alone, spaces trimmed", () => {
  assert.equal(nemTor("  Kapcsolat  "), "Kapcsolat");
  assert.equal(nemTor("Rendezett part."), "Rendezett part.");
  assert.equal(nemTor("Sporthorgászatra tervezve."), "Sporthorgászatra tervezve.");
});
