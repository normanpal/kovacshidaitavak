#!/usr/bin/env node
// Térköz-ellenőrző (29. és 41. javítás) – minden oldalon, 375, 768 és 1440 px-en.
//
//   1. címke → cím (41.): a címke (eyebrow) és az alatta lévő cím közti látható rés legalább
//      a cím saját sorköze: 1lh − 1cap (a szövegek text-box: trim-mel vágottak).
//   2. cím → szöveg (29.): a cím és az alatta lévő szöveg közti rés legalább a szöveg
//      sorköze (lh − cap).
//   3. A címke mellett álló (vagy rejtett címke utáni) cím nem kaphat 41-es margót.
//   A „címke → érték” párokat (címke után nem címelem, pl. egy nagy szám) külön listázza.
//
// Használat (a dev szerver fusson: astro dev --background):
//   node scripts/terkoz-ellenorzo.mjs                       – minden oldal, bejárva a főoldalról
//   node scripts/terkoz-ellenorzo.mjs /blog /arak           – csak ezek az oldalak
//   --alap http://127.0.0.1:4321   a szerver címe
//   --mentes meres.json            minden mért pár mentése (előtte–utána összevetéshez)
//   --elozo meres.json             hiba, ha egy pár rése kisebb lett, mint a mentésben
//   --ertek-hiba                   a „címke → érték” párok is hibának számítanak
//   --osszes                       a rendben lévő párokat is kiírja
// Böngésző: Microsoft Edge (EDGE_PATH környezeti változóval felülírható), CDP-n, csomag nélkül.
// Kilépési kód: 1, ha van hibás pár.

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SZELESSEGEK = [375, 768, 1440];
const PORT = 9333;

// Ismert ál-pozitívok: a két elem nem összetartozó címke és cím (a címke osztálya).
const KIZART = [
  // FotoSav: a kép helykitöltőjének felirata → a következő blokk címe.
  { cimke: "foto-sav_caption" },
  // SzallasVendeghaz: a mobil galéria számlálója → a jellemzők listájának első címe.
  { cimke: "szallas-vh_szamlalo" },
];

const args = process.argv.slice(2);
const opcio = (nev) => {
  const i = args.indexOf(nev);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const kapcsolo = (nev) => {
  const i = args.indexOf(nev);
  if (i < 0) return false;
  args.splice(i, 1);
  return true;
};
const ALAP = (opcio("--alap") ?? "http://127.0.0.1:4321").replace(/\/$/, "");
const MENTES = opcio("--mentes");
const ELOZO = opcio("--elozo");
const ERTEK_HIBA = kapcsolo("--ertek-hiba");
const OSSZES = kapcsolo("--osszes");
const OLDALAK = args.filter((a) => a.startsWith("/"));

const EDGE =
  process.env.EDGE_PATH ??
  (process.platform === "win32"
    ? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
    : "microsoft-edge");

// --- A böngészőben futó mérés -------------------------------------------------------------
// Önálló függvény: szövegként kerül a lapra (Runtime.evaluate).
function meres(kizart) {
  const CIM = 'h1,h2,h3,h4,h5,h6,[class*="text-style-h"],[class*="text-style-display"]';
  const VALODI_CIM = "h1,h2,h3,h4,h5,h6,.cimke-utan";
  const SZOVEG = 'p,li,dd,.text-style-main,.text-style-small,.text-style-large';
  const CIMKE = ".text-style-eyebrow";
  const latszik = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
  };
  const lh = (el) => {
    const cs = getComputedStyle(el);
    const v = parseFloat(cs.lineHeight);
    return Number.isNaN(v) ? parseFloat(cs.fontSize) * 1.2 : v;
  };
  // Cap height: an "H" in a trimmed clone of the element is exactly one cap tall.
  const cap = (el) => {
    const c = el.cloneNode(false);
    c.textContent = "H";
    c.removeAttribute("id");
    c.style.cssText += ";position:absolute;visibility:hidden;width:auto;margin:0;padding:0;";
    el.parentNode.insertBefore(c, el);
    const h = c.getBoundingClientRect().height;
    c.remove();
    return h;
  };
  // Component = the BEM block of the nearest element with a "block_part" class (the dev toolbar
  // strips data-astro-source-file after load).
  const komponens = (el) => {
    for (let x = el; x && x !== document.body; x = x.parentElement) {
      const c = [...x.classList].find((k) => /^[a-z][a-z0-9-]*_/.test(k));
      if (c) return c.split("_")[0];
    }
    return "?";
  };
  const szoveg = (el) => el.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
  const osztaly = (el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`;

  const elemek = [...document.querySelectorAll(`${CIMKE}, ${CIM}, ${SZOVEG}`)].filter(latszik);
  const parok = [];
  const szamlalo = new Map();
  for (let i = 0; i < elemek.length - 1; i++) {
    const a = elemek[i];
    const aCimke = a.matches(CIMKE) && !a.matches(CIM);
    const aCim = a.matches(CIM);
    if (!aCimke && !aCim) continue;
    // The next element below it in document order, not inside it and not around it.
    let b;
    for (let j = i + 1; j < elemek.length; j++) {
      const x = elemek[j];
      if (a.contains(x) || x.contains(a)) continue;
      b = x;
      break;
    }
    if (!b) continue;
    let tipus;
    if (aCimke && b.matches(CIM)) tipus = b.matches(VALODI_CIM) ? "cim" : "ertek";
    else if (aCim && b.matches(SZOVEG) && !b.matches(CIMKE) && !b.matches(CIM)) tipus = "szoveg";
    else continue;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    const res = rb.top - ra.bottom;
    const atfedes = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
    if (res < -1 || res > (tipus === "szoveg" ? 80 : 140) || atfedes <= 0) continue;
    const komp = komponens(a);
    if (kizart.some((k) => a.classList.contains(k.cimke))) continue;
    const celLh = lh(b);
    const celCap = cap(b);
    const kell = celLh - celCap;
    const sorok = Math.max(1, Math.round((rb.height - celCap) / celLh) + 1);
    // The key leaves out the type, so a pair that changes type still matches its baseline.
    const alap = `${komp}|${szoveg(a)}|${szoveg(b)}`;
    const n = (szamlalo.get(alap) ?? 0) + 1;
    szamlalo.set(alap, n);
    parok.push({
      kulcs: `${alap}|${n}`,
      tipus,
      komponens: komp,
      a: szoveg(a),
      aOsztaly: osztaly(a),
      b: szoveg(b),
      bOsztaly: osztaly(b),
      res: Math.round(res * 10) / 10,
      kell: Math.round(kell * 10) / 10,
      sorok: tipus === "szoveg" ? undefined : sorok,
      ok: res >= kell - 0.5,
    });
  }
  // A title that sits beside its label (or after a hidden one) must not get the 41. margin:
  // it would only push the title down.
  for (const t of document.querySelectorAll('.text-style-eyebrow + :is(h1,h2,h3,h4,h5,h6), .cimke-utan')) {
    if (!latszik(t)) continue;
    const mt = parseFloat(getComputedStyle(t).marginBlockStart);
    if (mt < 0.5) continue;
    const c = t.previousElementSibling;
    if (!c || !c.matches(CIMKE)) continue;
    const rt = t.getBoundingClientRect();
    const rc = c.getBoundingClientRect();
    const alatta = latszik(c) && rc.bottom <= rt.top - mt + 1;
    if (alatta) continue;
    parok.push({
      kulcs: `melle|${osztaly(c)}|${szoveg(t)}`,
      tipus: "melle",
      komponens: komponens(t),
      a: szoveg(c),
      aOsztaly: osztaly(c),
      b: szoveg(t),
      bOsztaly: osztaly(t),
      res: Math.round(mt * 10) / 10,
      kell: 0,
      ok: false,
    });
  }
  return parok;
}

// --- CDP ------------------------------------------------------------------------------------
const varj = (ms) => new Promise((r) => setTimeout(r, ms));

async function bongeszo() {
  const profil = mkdtempSync(join(tmpdir(), "terkoz-"));
  const proc = spawn(
    EDGE,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profil}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  let lap;
  for (let i = 0; i < 50 && !lap; i++) {
    await varj(200);
    try {
      const lista = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      lap = lista.find((t) => t.type === "page");
    } catch {}
  }
  if (!lap) throw new Error(`Az Edge nem indult el (${EDGE}).`);
  const ws = new WebSocket(lap.webSocketDebuggerUrl);
  await new Promise((r, h) => {
    ws.onopen = r;
    ws.onerror = h;
  });
  let id = 0;
  const varok = new Map();
  const esemenyek = new Map();
  ws.onmessage = (m) => {
    const u = JSON.parse(m.data);
    if (u.id && varok.has(u.id)) {
      const { r, h } = varok.get(u.id);
      varok.delete(u.id);
      u.error ? h(new Error(u.error.message)) : r(u.result);
    } else if (u.method && esemenyek.has(u.method)) {
      esemenyek.get(u.method)();
      esemenyek.delete(u.method);
    }
  };
  const kuld = (method, params = {}) =>
    new Promise((r, h) => {
      varok.set(++id, { r, h });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const esemeny = (method) => new Promise((r) => esemenyek.set(method, r));
  await kuld("Page.enable");
  await kuld("Runtime.enable");
  const kiertekel = async (kifejezes) => {
    const v = await kuld("Runtime.evaluate", { expression: kifejezes, awaitPromise: true, returnByValue: true });
    if (v.exceptionDetails) throw new Error(v.exceptionDetails.exception?.description ?? "Hiba a lapon");
    return v.result.value;
  };
  const megnyit = async (url, szelesseg) => {
    await kuld("Emulation.setDeviceMetricsOverride", {
      width: szelesseg,
      height: 900,
      deviceScaleFactor: 1,
      mobile: szelesseg < 768,
    });
    const betoltve = esemeny("Page.loadEventFired");
    await kuld("Page.navigate", { url });
    await betoltve;
    await kiertekel("document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 300)))");
  };
  const bezar = () => {
    ws.close();
    proc.kill();
    try {
      rmSync(profil, { recursive: true, force: true });
    } catch {}
  };
  return { kiertekel, megnyit, bezar };
}

// --- Futtatás -------------------------------------------------------------------------------
const b = await bongeszo();
try {
  let oldalak = OLDALAK;
  if (oldalak.length === 0) {
    // Internal pages linked from the home page and from those pages (two levels).
    const talalt = new Set(["/"]);
    const sor = ["/"];
    for (let szint = 0; szint < 2; szint++) {
      for (const ut of sor.splice(0)) {
        await b.megnyit(ALAP + ut, 1440);
        const linkek = await b.kiertekel(`[...document.querySelectorAll("a[href]")]
          .map((a) => new URL(a.getAttribute("href"), location.href))
          .filter((u) => u.origin === location.origin)
          .map((u) => u.pathname.replace(/\\/+$/, "") || "/")
          .filter((p) => !/^\\/(keystatic|_image|_astro|api)\\b/.test(p) && !/\\.[a-z0-9]+$/i.test(p))`);
        for (const l of linkek) {
          if (!talalt.has(l)) {
            talalt.add(l);
            sor.push(l);
          }
        }
      }
    }
    // Only pages that exist (no 404 placeholders in the menus yet).
    oldalak = [];
    for (const ut of [...talalt].sort()) {
      const v = await fetch(ALAP + ut).catch(() => undefined);
      if (v?.ok) oldalak.push(ut);
    }
  }

  const mind = [];
  for (const w of SZELESSEGEK) {
    for (const ut of oldalak) {
      await b.megnyit(ALAP + ut, w);
      const parok = await b.kiertekel(`(${meres.toString()})(${JSON.stringify(KIZART)})`);
      for (const p of parok) mind.push({ oldal: ut, szelesseg: w, ...p });
    }
  }

  // Older saves had the pair type at the start of the key.
  const regiKulcs = (k) => k.replace(/^(cim|ertek|szoveg)\|/, "");
  const elozo = ELOZO
    ? new Map(JSON.parse(readFileSync(ELOZO, "utf8")).map((p) => [`${p.oldal}|${p.szelesseg}|${regiKulcs(p.kulcs)}`, p]))
    : undefined;
  const csokkent = [];
  if (elozo) {
    for (const p of mind) {
      const e = elozo.get(`${p.oldal}|${p.szelesseg}|${p.kulcs}`);
      if (e && p.res < e.res - 0.5) csokkent.push({ ...p, elotte: e.res });
    }
  }
  if (MENTES) writeFileSync(MENTES, JSON.stringify(mind, null, 1));

  const sor = (p) =>
    `  ${String(p.szelesseg).padStart(4)}  ${p.oldal.padEnd(34)} ${p.komponens.padEnd(24)} „${p.a}” → „${p.b}”  rés ${p.res} / kell ${p.kell}${p.sorok > 1 ? `, ${p.sorok} sor` : ""}${p.elotte !== undefined ? `  (előtte ${p.elotte})` : ""}`;
  const csoport = (cim, lista) => {
    console.log(`\n${cim}: ${lista.length}`);
    for (const p of lista) console.log(sor(p));
  };

  const cim = mind.filter((p) => p.tipus === "cim");
  const ertek = mind.filter((p) => p.tipus === "ertek");
  const szoveg = mind.filter((p) => p.tipus === "szoveg");
  const melle = mind.filter((p) => p.tipus === "melle");
  console.log(`Oldalak: ${oldalak.length} · szélességek: ${SZELESSEGEK.join(", ")} px · ${ALAP}`);
  console.log(
    `Párok: címke → cím ${cim.length}, címke → érték ${ertek.length}, cím → szöveg ${szoveg.length}`,
  );
  csoport("HIBÁS címke → cím (41.)", cim.filter((p) => !p.ok));
  csoport(`${ERTEK_HIBA ? "HIBÁS" : "Tájékoztató:"} címke → érték`, ertek.filter((p) => !p.ok));
  csoport("HIBÁS cím → szöveg (29.)", szoveg.filter((p) => !p.ok));
  csoport("HIBÁS: 41-es margó a címke melletti (vagy rejtett címke utáni) címen", melle);
  if (elozo) csoport("HIBÁS: kisebb rés, mint előtte", csokkent);
  if (OSSZES) csoport("Rendben", mind.filter((p) => p.ok));

  const hibak =
    cim.filter((p) => !p.ok).length +
    szoveg.filter((p) => !p.ok).length +
    melle.length +
    csokkent.length +
    (ERTEK_HIBA ? ertek.filter((p) => !p.ok).length : 0);
  console.log(hibak ? `\n${hibak} hiba.` : "\nNincs hiba.");
  process.exitCode = hibak ? 1 : 0;
} finally {
  b.bezar();
}
