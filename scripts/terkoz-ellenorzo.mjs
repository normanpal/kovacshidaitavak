#!/usr/bin/env node
// Térköz-ellenőrző (29. és 41. javítás) – minden oldalon, 375, 768 és 1440 px-en.
//
//   1. címke → cím (41.): a címke (eyebrow) és az alatta lévő cím közti látható rés legalább
//      a cím saját sorköze: 1lh − 1cap (a szövegek text-box: trim-mel vágottak).
//   2. cím → szöveg (29.): a cím és az alatta lévő szöveg közti rés legalább a szöveg
//      sorköze (lh − cap).
//   3. A címke mellett álló (vagy rejtett címke utáni) cím nem kaphat 41-es margót.
//   A „címke → érték” párokat (címke után nem címelem, pl. egy nagy szám) külön listázza.
//   4. Vágott szöveg (49. b): a szöveg sordoboza részben kilóg-e egy overflow által vágott
//      ős dobozából (46.: text-box: trim + overflow) – 320, 375, 768 és 1440 px-en.
//   5. Képsor (49. a): a csak képekből álló sor (fizetési logók) fölötti rés nem nagyobb,
//      mint az alatta lévő (44.).
//   6. Szöveg és vonal (52.): a szöveg és a közvetlenül fölötte/alatta futó vonal (border)
//      közti rés legalább --space-2 (nem tapad). Alapból tájékoztató.
//      KORLÁT: csak a valódi elem border-top / border-bottom vonalát méri. A ::before /
//      ::after pszeudo-elemmel rajzolt vonalat NEM (a böngésző nem adja a dobozát) – pl. a
//      Kapcsolat Elérhetőségek címkék alatti vonalát (52.) sem. Bővítés: a Lumos-takarítás
//      körében (állapotdoksi, 30–35).
//
// Használat (a dev szerver fusson: astro dev --background):
//   node scripts/terkoz-ellenorzo.mjs                       – minden oldal, bejárva a főoldalról
//   node scripts/terkoz-ellenorzo.mjs /blog /arak           – csak ezek az oldalak
//   --alap http://127.0.0.1:4321   a szerver címe
//   --mentes meres.json            minden mért pár mentése (előtte–utána összevetéshez)
//   --elozo meres.json             hiba, ha egy pár rése kisebb lett, mint a mentésben
//   --ertek-hiba                   a „címke → érték” párok is hibának számítanak
//   --osszes                       a rendben lévő párokat is kiírja
//   --vagas-hiba                   a vágott szöveg is hibának számít (alapból tájékoztató)
//   --vonal-hiba                   a vonalhoz tapadó szöveg is hibának számít (alapból tájékoztató)
// Böngésző: Microsoft Edge (EDGE_PATH környezeti változóval felülírható), CDP-n, csomag nélkül.
// Kilépési kód: 1, ha van hibás pár.

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { tartalmiDoboz, tartalmiRes } from "./terkoz-doboz.mjs";

const SZELESSEGEK = [375, 768, 1440];
const VAGAS_SZELESSEGEK = [320, 375, 768, 1440];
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
const VAGAS_HIBA = kapcsolo("--vagas-hiba");
const VONAL_HIBA = kapcsolo("--vonal-hiba");
const OLDALAK = args.filter((a) => a.startsWith("/"));

const EDGE =
  process.env.EDGE_PATH ??
  (process.platform === "win32"
    ? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
    : "microsoft-edge");

// --- 49. (b): vágott szöveg ---------------------------------------------------------------
// A szöveg sordoboza (Range rect: a betűtípus ascent–descent sávja, ebbe esnek az ékezetek és
// a szárak) részben kilóg-e egy ős overflow: hidden/clip által vágott területéből (vagy egy
// nyitott <details> ::details-content-jéből). Csak a RÉSZBEN vágott sor számít: a teljesen
// kívül eső (line-clamp, csúszka, zárt tartalom) szándékos. A görgethető (auto/scroll)
// dobozok és a képernyőolvasós (≤ 2 px) dobozok kimaradnak. Függőleges irány. A zárt
// <details>-eket előbb kinyitja (a GYIK válasza is ide tartozik; a térköz-mérés már lefutott).
async function vagas() {
  const TUR = 0.5;
  const zart = [...document.querySelectorAll("details:not([open])")];
  zart.forEach((d) => (d.open = true));
  if (zart.length) await new Promise((r) => setTimeout(r, 500));
  const talalat = [];
  const komponens = (el) => {
    for (let x = el; x && x !== document.body; x = x.parentElement) {
      const c = [...x.classList].find((k) => /^[a-z][a-z0-9-]*_/.test(k));
      if (c) return c.split("_")[0];
    }
    return "?";
  };
  const osztaly = (el) => `${el.tagName.toLowerCase()}${[...el.classList].map((c) => "." + c).join("")}`;
  // The clip rectangles above an element: [top, bottom, the clipping element].
  const vagok = (el) => {
    const lista = [];
    for (let x = el; x && x !== document.documentElement; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (x.tagName === "DETAILS" && x.open) {
        const s = x.querySelector(":scope > summary");
        if (s && !s.contains(el)) {
          const r = x.getBoundingClientRect();
          lista.push([s.getBoundingClientRect().bottom, r.bottom, x, "::details-content"]);
        }
      }
      // WebKit (iPhone Safari) clips a form control's content to its own box even with
      // overflow: visible (46.: the „Nyomtatás” button), so those count as clipping too.
      const webkit = x.matches("button, input, select, textarea");
      if (!webkit && !/hidden|clip/.test(cs.overflowY)) continue;
      const r = x.getBoundingClientRect();
      if (r.height <= 2 || r.width <= 2) continue;
      const fent = r.top + parseFloat(cs.borderTopWidth);
      const lent = r.bottom - parseFloat(cs.borderBottomWidth);
      lista.push([fent, lent, x, webkit ? "WebKit: vezérlő" : `overflow-y: ${cs.overflowY}`]);
    }
    return lista;
  };
  const jart = new Set();
  const bejaro = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  for (let n = bejaro.nextNode(); n; n = bejaro.nextNode()) {
    const el = n.parentElement;
    if (!el || el.closest("script,style,noscript,template,astro-dev-toolbar,[aria-hidden='true']")) continue;
    if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const sorok = [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
    if (!sorok.length) continue;
    for (const [fent, lent, x, mi] of vagok(el)) {
      for (const r of sorok) {
        const kint = r.bottom <= fent + TUR || r.top >= lent - TUR; // wholly outside: intended
        const fel = fent - r.top;
        const le = r.bottom - lent;
        if (kint || (fel <= TUR && le <= TUR)) continue;
        const kulcs = `${osztaly(el)}|${osztaly(x)}|${n.textContent.trim().slice(0, 20)}`;
        if (jart.has(kulcs)) break;
        jart.add(kulcs);
        talalat.push({
          komponens: komponens(el),
          elem: osztaly(el),
          vago: `${osztaly(x)} (${mi})`,
          szoveg: n.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
          fent: Math.round(Math.max(0, fel) * 10) / 10,
          lent: Math.round(Math.max(0, le) * 10) / 10,
        });
        break;
      }
    }
  }
  return talalat;
}

// 5. Képsor (49. a, 44.): egy csak képekből álló sor (pl. a fizetési logók) a fölötte álló
// szöveghez tartozik: a szöveg → képsor rés nem lehet nagyobb, mint a képsor → következő elem
// rés. Képsor: legalább két img/svg, szöveg nélkül; a legkülső ilyen elem számít.
function kepsor(tartalmiDoboz) {
  const SZOVEGES = 'p,li,dd,dt,a,h1,h2,h3,h4,h5,h6,[class*="text-style-"]';
  const latszik = (el) => el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().height > 0;
  const kepekbol = (el) =>
    !el.textContent.trim() && el.querySelectorAll("img,svg").length >= 2 && el.children.length >= 2;
  const komponens = (el) => {
    for (let x = el; x && x !== document.body; x = x.parentElement) {
      const c = [...x.classList].find((k) => /^[a-z][a-z0-9-]*_/.test(k));
      if (c) return c.split("_")[0];
    }
    return "?";
  };
  const szoveg = (el) => el.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
  const doboz = (el) => tartalmiDoboz(el.getBoundingClientRect(), getComputedStyle(el));
  const fed = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0;
  const mind = [...document.body.querySelectorAll("*")];
  const sorok = mind.filter(
    (el) => el.matches("ul,ol,div,p") && latszik(el) && kepekbol(el) && !(el.parentElement && kepekbol(el.parentElement)),
  );
  const parok = [];
  for (const s of sorok) {
    const rs = s.getBoundingClientRect();
    const ds = doboz(s);
    const i = mind.indexOf(s);
    // The text right above: the last visible text element before it, above it and in line with it.
    let elotte;
    for (let j = i - 1; j >= 0; j--) {
      const x = mind[j];
      if (x.contains(s) || !x.matches(SZOVEGES) || !x.textContent.trim() || !latszik(x)) continue;
      const r = x.getBoundingClientRect();
      if (r.bottom > rs.top + 1 || !fed(r, rs)) continue;
      elotte = x;
      break;
    }
    // The next element below it: text, image or control, in line with it.
    let utana;
    for (let j = i + 1; j < mind.length; j++) {
      const x = mind[j];
      if (s.contains(x) || !latszik(x)) continue;
      const sajatSzoveg = [...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!sajatSzoveg && !x.matches("img,svg,button,input")) continue;
      const r = x.getBoundingClientRect();
      if (r.top < rs.bottom - 1 || !fed(r, rs)) continue;
      utana = x;
      break;
    }
    if (!elotte || !utana) continue;
    const fole = ds.top - doboz(elotte).bottom;
    const ala = doboz(utana).top - ds.bottom;
    if (fole < -1 || fole > 140) continue;
    parok.push({
      kulcs: `kepsor|${komponens(s)}|${szoveg(elotte)}`,
      tipus: "kepsor",
      komponens: komponens(s),
      a: szoveg(elotte),
      b: `képsor → „${szoveg(utana)}”`,
      res: Math.round(fole * 10) / 10,
      kell: Math.round(ala * 10) / 10,
      ok: fole <= ala + 0.5,
    });
  }
  return parok;
}

// 6. Szöveg és vonal (52.): egy szöveg (tartalmi doboza, a vágott szöveg látható része) és a
// közvetlenül fölötte vagy alatta futó vonal (egy elem border-top / border-bottom) közti rés
// legalább --space-2. Az ::before / ::after vonalakat nem látja (a böngésző nem adja a dobozukat).
function vonal(tartalmiDoboz) {
  const SZOVEG = 'p,li,dd,dt,a,h1,h2,h3,h4,h5,h6,[class*="text-style-"]';
  const latszik = (el) => el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().height > 0;
  const proba = document.createElement("div");
  proba.style.cssText = "position:absolute;visibility:hidden;height:var(--space-2)";
  document.body.append(proba);
  const MIN = proba.getBoundingClientRect().height;
  proba.remove();
  const komponens = (el) => {
    for (let x = el; x && x !== document.body; x = x.parentElement) {
      const c = [...x.classList].find((k) => /^[a-z][a-z0-9-]*_/.test(k));
      if (c) return c.split("_")[0];
    }
    return "?";
  };
  const szoveg = (el) => el.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
  const osztaly = (el) => `${el.tagName.toLowerCase()}${[...el.classList].map((c) => "." + c).join("")}`;
  const lathatoSzin = (c) => c && !/^rgba\(.*,\s*0\)$/.test(c) && c !== "transparent";
  // Lines: [y, left, right, element].
  const vonalak = [];
  for (const el of document.body.querySelectorAll("*")) {
    const cs = getComputedStyle(el);
    const fent = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none" && lathatoSzin(cs.borderTopColor);
    const lent = parseFloat(cs.borderBottomWidth) > 0 && cs.borderBottomStyle !== "none" && lathatoSzin(cs.borderBottomColor);
    if (!fent && !lent) continue;
    // A box with a frame on the sides too (chip, button, field) is not a line.
    const oldal = (o) => parseFloat(cs[`border${o}Width`]) > 0 && cs[`border${o}Style`] !== "none";
    if (oldal("Left") && oldal("Right")) continue;
    if (!latszik(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 24) continue;
    if (fent) vonalak.push([r.top + parseFloat(cs.borderTopWidth), r.left, r.right, el]);
    if (lent) vonalak.push([r.bottom - parseFloat(cs.borderBottomWidth), r.left, r.right, el]);
  }
  // Text elements with text of their own (not just the wrapper of other text elements).
  const szovegek = [...document.body.querySelectorAll(SZOVEG)].filter(
    (el) =>
      [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) &&
      !el.closest("[aria-hidden='true'],.sr-only,astro-dev-toolbar") &&
      latszik(el),
  );
  const dobozok = szovegek.map((el) => {
    const r = el.getBoundingClientRect();
    return [el, r, tartalmiDoboz(r, getComputedStyle(el))];
  });
  const parok = [];
  const jart = new Set();
  for (const [y, bal, jobb, v] of vonalak) {
    // The nearest text above and below the line, in line with it.
    let fole, ala;
    for (const [el, r, d] of dobozok) {
      if (Math.min(r.right, jobb) - Math.max(r.left, bal) <= 0) continue;
      const fel = y - d.bottom; // text above the line
      const le = d.top - y; // text below the line
      if (fel >= -0.5 && (!fole || fel < fole[1])) fole = [el, fel];
      if (le >= -0.5 && (!ala || le < ala[1])) ala = [el, le];
    }
    for (const [hol, t] of [["fölötte", fole], ["alatta", ala]]) {
      if (!t || t[1] >= MIN - 0.5) continue;
      const kulcs = `vonal|${osztaly(v)}|${hol}|${szoveg(t[0])}`;
      if (jart.has(kulcs)) continue;
      jart.add(kulcs);
      parok.push({
        kulcs,
        tipus: "vonal",
        komponens: komponens(t[0]),
        a: szoveg(t[0]),
        b: `vonal ${hol === "fölötte" ? "alatta" : "fölötte"} (${osztaly(v)})`,
        res: Math.round(t[1] * 10) / 10,
        kell: Math.round(MIN * 10) / 10,
        ok: false,
      });
    }
  }
  return parok;
}

// --- A böngészőben futó mérés -------------------------------------------------------------
// Önálló függvény: szövegként kerül a lapra (Runtime.evaluate).
function meres(kizart, tartalmiDoboz, tartalmiRes) {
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

  // A text element without text (e.g. the li of a logo row) is not a text: case 5 checks it.
  const elemek = [...document.querySelectorAll(`${CIMKE}, ${CIM}, ${SZOVEG}`)].filter(
    (el) => latszik(el) && (el.matches(`${CIMKE}, ${CIM}`) || el.textContent.trim()),
  );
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
    // Between the content boxes: a gap given as padding is a gap too (terkoz-doboz.mjs).
    const csb = getComputedStyle(b);
    const res = tartalmiRes(ra, getComputedStyle(a), rb, csb);
    const bTartalom = tartalmiDoboz(rb, csb).height;
    const atfedes = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
    if (res < -1 || res > (tipus === "szoveg" ? 80 : 140) || atfedes <= 0) continue;
    const komp = komponens(a);
    if (kizart.some((k) => a.classList.contains(k.cimke))) continue;
    const celLh = lh(b);
    const celCap = cap(b);
    const kell = celLh - celCap;
    const sorok = Math.max(1, Math.round((bTartalom - celCap) / celLh) + 1);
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
  const vagott = [];
  for (const w of VAGAS_SZELESSEGEK) {
    for (const ut of oldalak) {
      await b.megnyit(ALAP + ut, w);
      if (SZELESSEGEK.includes(w)) {
        const parok = await b.kiertekel(
          `(() => { ${tartalmiDoboz}; ${tartalmiRes}; return (${meres})(${JSON.stringify(KIZART)}, tartalmiDoboz, tartalmiRes); })()`,
        );
        for (const p of parok) mind.push({ oldal: ut, szelesseg: w, ...p });
        for (const f of [kepsor, vonal]) {
          const t = await b.kiertekel(`(() => { ${tartalmiDoboz}; return (${f})(tartalmiDoboz); })()`);
          for (const p of t) mind.push({ oldal: ut, szelesseg: w, ...p });
        }
      }
      for (const v of await b.kiertekel(`(${vagas.toString()})()`)) vagott.push({ oldal: ut, szelesseg: w, ...v });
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
  const kepsorok = mind.filter((p) => p.tipus === "kepsor");
  const vonalak = mind.filter((p) => p.tipus === "vonal");
  console.log(`Oldalak: ${oldalak.length} · szélességek: ${SZELESSEGEK.join(", ")} px · ${ALAP}`);
  console.log(
    `Párok: címke → cím ${cim.length}, címke → érték ${ertek.length}, cím → szöveg ${szoveg.length}, képsor ${kepsorok.length}`,
  );
  csoport("HIBÁS címke → cím (41.)", cim.filter((p) => !p.ok));
  csoport(`${ERTEK_HIBA ? "HIBÁS" : "Tájékoztató:"} címke → érték`, ertek.filter((p) => !p.ok));
  csoport("HIBÁS cím → szöveg (29.)", szoveg.filter((p) => !p.ok));
  csoport("HIBÁS: 41-es margó a címke melletti (vagy rejtett címke utáni) címen", melle);
  csoport(
    "HIBÁS képsor (49. a): szöveg → képsor rés nagyobb, mint képsor → következő (kell = az alatta lévő rés)",
    kepsorok.filter((p) => !p.ok),
  );
  csoport(`${VONAL_HIBA ? "HIBÁS" : "Tájékoztató:"} szöveg túl közel a vonalhoz (52.; kell = --space-2)`, vonalak);
  if (elozo) csoport("HIBÁS: kisebb rés, mint előtte", csokkent);
  console.log(`
${VAGAS_HIBA ? "HIBÁS" : "Tájékoztató:"} vágott szöveg (49. b; ${VAGAS_SZELESSEGEK.join(", ")} px): ${vagott.length}`);
  for (const v of vagott)
    console.log(
      `  ${String(v.szelesseg).padStart(4)}  ${v.oldal.padEnd(34)} ${v.komponens.padEnd(20)} ${v.elem} „${v.szoveg}”  vágja: ${v.vago}  fent ${v.fent} / lent ${v.lent} px`,
    );
  if (OSSZES) csoport("Rendben", mind.filter((p) => p.ok));

  const hibak =
    cim.filter((p) => !p.ok).length +
    szoveg.filter((p) => !p.ok).length +
    melle.length +
    kepsorok.filter((p) => !p.ok).length +
    (VONAL_HIBA ? vonalak.length : 0) +
    csokkent.length +
    (VAGAS_HIBA ? vagott.length : 0) +
    (ERTEK_HIBA ? ertek.filter((p) => !p.ok).length : 0);
  console.log(hibak ? `\n${hibak} hiba.` : "\nNincs hiba.");
  process.exitCode = hibak ? 1 : 0;
} finally {
  b.bezar();
}
