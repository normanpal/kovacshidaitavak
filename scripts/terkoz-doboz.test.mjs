// `npm test` – a térköz-ellenőrző a tartalmi dobozok között mér (padding és keret nélkül).
import { test } from "node:test";
import assert from "node:assert/strict";
import { tartalmiDoboz, tartalmiRes } from "./terkoz-doboz.mjs";

const stilus = (o = {}) => ({
  borderTopWidth: "0px",
  borderBottomWidth: "0px",
  paddingTop: "0px",
  paddingBottom: "0px",
  ...o,
});

test("padding and border are not part of the content box", () => {
  const d = tartalmiDoboz({ top: 100, bottom: 160 }, stilus({ paddingTop: "12px", borderTopWidth: "1px", paddingBottom: "4px" }));
  assert.deepEqual(d, { top: 113, bottom: 156, height: 43 });
});

test("a gap given as padding counts (the milestones' year → sentence)", () => {
  // Margin: boxes 13 px apart. Padding: boxes touch, the text starts 13 px lower.
  const marginnal = tartalmiRes({ top: 0, bottom: 40 }, stilus(), { top: 53, bottom: 80 }, stilus());
  const paddinggal = tartalmiRes({ top: 0, bottom: 40 }, stilus(), { top: 40, bottom: 80 }, stilus({ paddingTop: "13px" }));
  assert.equal(marginnal, 13);
  assert.equal(paddinggal, 13);
});

test("the upper element's bottom padding counts too", () => {
  assert.equal(tartalmiRes({ top: 0, bottom: 50 }, stilus({ paddingBottom: "10px" }), { top: 50, bottom: 80 }, stilus()), 10);
});
