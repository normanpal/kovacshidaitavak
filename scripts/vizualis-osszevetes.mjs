#!/usr/bin/env node
// Vizuális összevetés (4. kör, Lumos-takarítás): bizonyítja, hogy egy átrendezés után az
// oldalak ugyanúgy néznek ki, mint előtte.
//
//   node scripts/vizualis-osszevetes.mjs --mentes <mappa>                  felvétel
//   node scripts/vizualis-osszevetes.mjs --elozo <mappa> --mentes <mappa2> felvétel + összevetés
//   [--alap http://127.0.0.1:4321] [/oldal …]  (alapból a térköz-ellenőrző oldallistája)
//
// Minden oldalt 375, 768 és 1440 px-en vesz fel, kinyitott <details>-ekkel, betöltött lusta
// képekkel, animáció és videó nélkül, az oldal tetejére görgetve:
//   1. geometria + stílus: minden látható elem doboza (0,5 px-re kerekítve) és fő számított
//      stílusai (betű, szín, margó, belső térköz, gap, háttér, szegély, átlátszóság);
//   2. teljes oldalas képernyőkép (PNG). Az összevetés a böngészőben, vásznon számolja az
//      eltérő pixeleket (csatornánként > 8 eltérés) és a helyüket.
// Kimenet: oldalanként és szélességenként az eltérő elemek (legfeljebb 12) és a pixel-eltérés.
// Ugyanazon a napon futtasd (a „Ma nyitva” és a dátumok a mai naptól függnek).
//
// Böngésző: Microsoft Edge, CDP-n, csomag nélkül (cdp-bongeszo.mjs).

import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { bongeszo, oldalLista, varj } from "./cdp-bongeszo.mjs";

const SZELESSEGEK = [375, 768, 1440];
const PORT = 9334;

const args = process.argv.slice(2);
const opcio = (nev) => {
  const i = args.indexOf(nev);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const ALAP = (opcio("--alap") ?? "http://127.0.0.1:4321").replace(/\/$/, "");
const MENTES = opcio("--mentes");
const ELOZO = opcio("--elozo");
const OLDALAK = args.filter((a) => a.startsWith("/"));
if (!MENTES) {
  console.error("Használat: --mentes <mappa> [--elozo <mappa>]");
  process.exit(2);
}
mkdirSync(MENTES, { recursive: true });

// Önálló függvény: szövegként kerül a lapra. Előkészíti a lapot, és visszaadja a teljes
// magasságot.
async function elokeszit() {
  const st = document.createElement("style");
  st.textContent =
    "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}";
  document.head.append(st);
  for (const d of document.querySelectorAll("details")) d.open = true;
  for (const v of document.querySelectorAll("video")) {
    v.pause();
    v.removeAttribute("autoplay");
    v.style.visibility = "hidden";
  }
  for (const i of document.querySelectorAll("img")) i.loading = "eager";
  const h = () => document.documentElement.scrollHeight;
  for (let y = 0; y < h(); y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 30));
  }
  window.scrollTo(0, 0);
  await Promise.all(
    [...document.images].map((i) => (i.complete ? 0 : new Promise((r) => ((i.onload = r), (i.onerror = r))))),
  );
  await new Promise((r) => setTimeout(r, 400));
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 200));
  return h();
}

// Önálló függvény: minden látható elem doboza és fő stílusai, DOM-útvonal szerint.
function geometria() {
  const PROPS = [
    "display", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "color", "backgroundColor",
    "marginTop", "marginRight", "marginBottom", "marginLeft",
    "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
    "rowGap", "columnGap", "borderTopWidth", "borderBottomWidth", "borderLeftWidth", "borderRightWidth",
    "borderTopColor", "opacity", "objectPosition", "aspectRatio",
  ];
  const k = (n) => Math.round(n * 2) / 2;
  const ki = {};
  const ut = (el) => {
    const r = [];
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const i = [...e.parentElement.children].indexOf(e);
      r.push(`${e.tagName.toLowerCase()}${i}`);
    }
    return r.reverse().join(">");
  };
  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest("script, style, template, astro-dev-toolbar")) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const s = {};
    for (const p of PROPS) s[p] = cs[p];
    ki[ut(el)] = {
      o: (el.getAttribute("class") ?? "").split(/\s+/).filter((c) => !c.startsWith("astro-")).slice(0, 3).join("."),
      d: [k(r.left), k(r.top + scrollY), k(r.width), k(r.height)],
      s,
    };
  }
  return ki;
}

// Önálló függvény: két PNG (data URL) pixel-eltérése vásznon.
async function pixelEltérés(a, b) {
  const kep = (src) => new Promise((r, h) => { const i = new Image(); i.onload = () => r(i); i.onerror = h; i.src = src; });
  const [ia, ib] = await Promise.all([kep(a), kep(b)]);
  const w = Math.max(ia.width, ib.width);
  const h = Math.max(ia.height, ib.height);
  const adat = (i) => {
    const c = new OffscreenCanvas(w, h);
    const x = c.getContext("2d");
    x.drawImage(i, 0, 0);
    return x.getImageData(0, 0, w, h).data;
  };
  const da = adat(ia);
  const db = adat(ib);
  let n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < da.length; i += 4) {
    if (Math.abs(da[i] - db[i]) > 8 || Math.abs(da[i + 1] - db[i + 1]) > 8 || Math.abs(da[i + 2] - db[i + 2]) > 8) {
      n++;
      const p = i / 4, x = p % w, y = (p - x) / w;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  return { n, meret: [ia.width, ia.height, ib.width, ib.height], doboz: n ? [x0, y0, x1, y1] : null };
}

const fajl = (ut, w, kit) => `${(ut.replace(/\//g, "_") || "_") || "_"}-${w}.${kit}`;

const b = await bongeszo(PORT);
try {
  const oldalak = OLDALAK.length ? OLDALAK : await oldalLista(b, ALAP);
  console.log(`Oldalak: ${oldalak.length} · szélességek: ${SZELESSEGEK.join(", ")} px · ${ALAP}`);
  let osszHiba = 0;
  for (const w of SZELESSEGEK) {
    for (const ut of oldalak) {
      await b.megnyit(ALAP + ut, w);
      await b.kuld("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
      const magas = await b.kiertekel(`(${elokeszit.toString()})()`);
      const geo = await b.kiertekel(`(${geometria.toString()})()`);
      const kep = await b.kuld("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width: w, height: magas, scale: 1 },
      });
      writeFileSync(join(MENTES, fajl(ut, w, "json")), JSON.stringify(geo));
      writeFileSync(join(MENTES, fajl(ut, w, "png")), Buffer.from(kep.data, "base64"));

      if (!ELOZO) continue;
      const elozoJson = join(ELOZO, fajl(ut, w, "json"));
      if (!existsSync(elozoJson)) {
        console.log(`  ${String(w).padStart(4)}  ${ut}: nincs előző felvétel`);
        continue;
      }
      const regi = JSON.parse(readFileSync(elozoJson, "utf8"));
      const elteres = [];
      for (const kulcs of new Set([...Object.keys(regi), ...Object.keys(geo)])) {
        const r = regi[kulcs];
        const u = geo[kulcs];
        if (!r || !u) {
          elteres.push(`${r ? "eltűnt" : "új"}: ${(r ?? u).o || kulcs}`);
          continue;
        }
        const d = r.d.map((v, i) => u.d[i] - v);
        const st = Object.keys(r.s).filter((p) => r.s[p] !== u.s[p]).map((p) => `${p} ${r.s[p]} → ${u.s[p]}`);
        if (d.some((v) => Math.abs(v) > 0.5) || st.length)
          elteres.push(`${u.o || kulcs}: ${d.some((v) => Math.abs(v) > 0.5) ? `doboz Δ ${d.join(", ")} ` : ""}${st.join("; ")}`);
      }
      const regiPng = readFileSync(join(ELOZO, fajl(ut, w, "png")));
      let pix = { n: 0 };
      if (!regiPng.equals(Buffer.from(kep.data, "base64"))) {
        await b.megnyit("about:blank", w);
        pix = await b.kiertekel(
          `(${pixelEltérés.toString()})("data:image/png;base64,${regiPng.toString("base64")}", "data:image/png;base64,${kep.data}")`,
        );
      }
      const hiba = elteres.length > 0 || pix.n > 0;
      if (hiba) osszHiba++;
      console.log(
        `  ${String(w).padStart(4)}  ${ut.padEnd(36)} ${hiba ? "ELTÉR" : "azonos"}  elemek: ${elteres.length}  pixelek: ${pix.n}${pix.doboz ? ` (x ${pix.doboz[0]}–${pix.doboz[2]}, y ${pix.doboz[1]}–${pix.doboz[3]}; méret ${pix.meret.join("×")})` : ""}`,
      );
      for (const e of elteres.slice(0, 12)) console.log(`        ${e}`);
      if (elteres.length > 12) console.log(`        … és még ${elteres.length - 12}`);
    }
  }
  if (ELOZO) {
    console.log(osszHiba ? `\n${osszHiba} oldal/szélesség eltér.` : "\nMinden oldal azonos.");
    process.exitCode = osszHiba ? 1 : 0;
  }
} finally {
  b.bezar();
}
