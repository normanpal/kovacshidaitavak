/** `npm test` – the Egyesület anniversary cell and the -ban/-ben suffix. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { jubileum } from "./jubileum.ts";
import { banRag } from "./rag.ts";

test("before the 50th year: 50 · év 2027-ben", () => {
  assert.deepEqual(jubileum(1977, 2026), { ertek: "50", cim: "év 2027-ben" });
});

test("from the 50th year: years since founding", () => {
  assert.deepEqual(jubileum(1977, 2027), { ertek: "50", cim: "éve" });
  assert.deepEqual(jubileum(1977, 2031), { ertek: "54", cim: "éve" });
});

test("-ban/-ben by the last word said", () => {
  assert.equal(banRag(2027), "ben");
  assert.equal(banRag(2028), "ban");
  assert.equal(banRag(2023), "ban");
  assert.equal(banRag(2026), "ban");
  assert.equal(banRag(2025), "ben");
  assert.equal(banRag(2000), "ben");
  assert.equal(banRag(2020), "ban");
  assert.equal(banRag(2030), "ban");
  assert.equal(banRag(2040), "ben");
  assert.equal(banRag(2100), "ban");
});
