import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { SITE_LOCALE, SITE_TIME_ZONE } from "@/consts.ts";

/* Dates: every date in the content is a Budapest wall-clock value ("2027-05-12" or "2027-05-12T08:00"). */

export const HONAPOK = [
  "január",
  "február",
  "március",
  "április",
  "május",
  "június",
  "július",
  "augusztus",
  "szeptember",
  "október",
  "november",
  "december",
];
export const HONAPOK_ROVID = [
  "jan.",
  "febr.",
  "márc.",
  "ápr.",
  "máj.",
  "jún.",
  "júl.",
  "aug.",
  "szept.",
  "okt.",
  "nov.",
  "dec.",
];
export const NAPOK = [
  "vasárnap",
  "hétfő",
  "kedd",
  "szerda",
  "csütörtök",
  "péntek",
  "szombat",
];

export type Ymd = { y: number; m: number; d: number };

export function parseYmd(value: string): Ymd {
  const [y, m, d] = value.slice(0, 10).split("-").map(Number);
  return { y, m, d };
}

export function parseIdo(value: string): string {
  return value.length > 10 ? value.slice(11, 16) : "";
}

export function ymdToString({ y, m, d }: Ymd) {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

const dayNumber = ({ y, m, d }: Ymd) => Date.UTC(y, m - 1, d) / 86_400_000;

export function napKulonbseg(from: Ymd, to: Ymd) {
  return Math.round(dayNumber(to) - dayNumber(from));
}

export function hetNapja(date: Ymd) {
  return NAPOK[new Date(Date.UTC(date.y, date.m - 1, date.d)).getUTCDay()];
}

/** Today's date and time in Budapest, at build time. The page script refreshes anything relative to it. */
export function most(): { datum: Ymd; ido: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return {
    datum: { y: +get("year"), m: +get("month"), d: +get("day") },
    ido: `${get("hour")}:${get("minute")}`,
  };
}

export const ido = (hhmm: string) => hhmm.replace(":", ".");

export function datumHosszu(date: Ymd, ev = true) {
  return `${ev ? `${date.y}. ` : ""}${HONAPOK[date.m - 1]} ${date.d}.`;
}

export function datumPontos(date: Ymd) {
  return `${date.y}. ${String(date.m).padStart(2, "0")}. ${String(date.d).padStart(2, "0")}.`;
}

export const nagybetu = (text: string) =>
  text.charAt(0).toLocaleUpperCase(SITE_LOCALE) + text.slice(1);

export function szam(value: number, fractionDigits = 1) {
  return new Intl.NumberFormat(SITE_LOCALE, {
    maximumFractionDigits: fractionDigits,
    useGrouping: "always",
  }).format(value);
}

/** Article before a Hungarian word: "az" before a vowel, "a" otherwise. */
export const nevelo = (word: string) =>
  /^[aáeéiíoóöőuúüű]/i.test(word) ? "az" : "a";

/** "Új-tó" → "Új-tóba". Every lake name ends in -tó. */
export const toba = (nev: string) => `${nev}ba`;

/* People (Egyesület) */

/** A group's people who agreed to appear (GDPR), in their order. */
export async function szemelyek(csoport: CollectionEntry<"szemelyek">["data"]["csoport"]) {
  return (await getCollection("szemelyek", (s) => s.data.csoport === csoport && s.data.hozzajarulas)).sort(
    (a, b) => a.data.sorrend - b.data.sorrend,
  );
}

/** A CMS value still waiting for its content: „[Helykitöltő …]” (shown orange, never linked). */
export const helykitolto = (szoveg?: string) => !!szoveg && /^\[.*\]$/.test(szoveg.trim());

/* Settings */

export async function beallitasok() {
  const entry = await getEntry("beallitasok", "altalanos");
  if (!entry) throw new Error("Hiányzik: src/content/beallitasok/altalanos.json");
  return entry.data;
}

export const telHref = (telefon: string) => `tel:${telefon.replace(/[^\d+]/g, "")}`;

/** "Harkánytól 4 km": the one source of the distance (Elérhetőség → Távolság), the {távolság} marker. */
export const tavolsagSzoveg = (t: { km: number; honnan: string }) => `${t.honnan} ${szam(t.km)} km`;

/** The approach text with its {távolság} marker filled in (front page CTA, /kapcsolat). */
export async function megkozelites() {
  const b = await beallitasok();
  return jelolok(b.megkozelites, { távolság: tavolsagSzoveg(b.tavolsag) }, "Elérhetőség → Megközelítés");
}

/** Keeps a short last word pair of a large line together: src/utils/nemtor.ts. */
export { nemTor } from "./nemtor.ts";

/* Opening hours */

export type Szezon = CollectionEntry<"beallitasok">["data"]["nyitvatartas"][number];

const md = (value: string) => {
  const [m, d] = value.split("-").map(Number);
  return m * 100 + d;
};

export function szezonAktiv(szezon: Szezon, date: Ymd) {
  const today = date.m * 100 + date.d;
  const start = md(szezon.kezdet);
  const end = md(szezon.veg);
  return start <= end
    ? today >= start && today <= end
    : today >= start || today <= end;
}

export function aktualisSzezon(szezonok: Szezon[], date = most().datum) {
  return szezonok.find((szezon) => szezonAktiv(szezon, date));
}

export function szezonIdoszak(szezon: Szezon) {
  const [km, kd] = szezon.kezdet.split("-").map(Number);
  const [vm, vd] = szezon.veg.split("-").map(Number);
  const veg = vm === 2 && vd >= 28 ? "február vége" : `${HONAPOK[vm - 1]} ${vd}.`;
  return `${HONAPOK[km - 1]} ${kd}. – ${veg}`;
}

export function szezonIdoszakRovid(szezon: Szezon) {
  const [km, kd] = szezon.kezdet.split("-").map(Number);
  const [vm, vd] = szezon.veg.split("-").map(Number);
  const veg = vm === 2 && vd >= 28 ? "febr. vége" : `${HONAPOK_ROVID[vm - 1]} ${vd}.`;
  return `${HONAPOK_ROVID[km - 1]} ${kd}. – ${veg}`;
}

export const szezonIdo = (szezon: Szezon) => `${ido(szezon.nyit)}–${ido(szezon.zar)}`;

/* Prices */

export type Ar = CollectionEntry<"arlista">;
export type ArKategoria = Ar["data"]["kategoria"];

/** Every price (one file = one price), or one category's, in `sorrend` order. */
export async function arlista(kategoria?: ArKategoria) {
  return (await getCollection("arlista", (e) => !kategoria || e.data.kategoria === kategoria)).sort(
    (a, b) => a.data.sorrend - b.data.sorrend || a.data.nev.localeCompare(b.data.nev, SITE_LOCALE),
  );
}

/** The price to show: the sum of the parts for permits, the `ar` field otherwise (null = placeholder). */
export function arOsszeg(t: Ar["data"]) {
  return t.osszetevok.length ? t.osszetevok.reduce((sum, o) => sum + o.ar, 0) : (t.ar ?? null);
}

export function ft(ar: number | null | undefined) {
  return ar == null ? "[ár] Ft" : `${szam(ar, 0)} Ft`;
}

/** "2 500 Ft-tól": the lowest day-ticket price (both day-ticket categories). */
export async function napijegyTol() {
  const arak = (await arlista())
    .filter((t) => t.data.kategoria.startsWith("napijegy-"))
    .map((t) => arOsszeg(t.data))
    .filter((ar): ar is number => ar != null);
  return `${arak.length ? szam(Math.min(...arak), 0) : "[ár]"} Ft-tól`;
}

/* Lakes */

export async function tavak() {
  return (await getCollection("tavak")).sort((a, b) => a.data.sorrend - b.data.sorrend);
}

export type To = CollectionEntry<"tavak">;

/** The lakes' total area in hectares (front page and /tavak facts; Norman: computed, not "30 ha"). */
export async function tavakOsszterulet() {
  return (await tavak()).reduce((osszeg, to) => osszeg + to.data.terulet, 0);
}

/** The lake with the deepest point (`maxMelyseg`), or undefined while no lake has one. */
export async function legmelyebbTo(): Promise<To | undefined> {
  return (await tavak())
    .filter((to) => to.data.maxMelyseg != null)
    .sort((a, b) => b.data.maxMelyseg! - a.data.maxMelyseg!)[0];
}

/** "#szodonyi-to": a lake's section on /tavak (jump links, aerial photo markers). */
export const toHorgony = (to: To) => `#${to.id}`;

/** "átlag 1,8 m · legmélyebb 6 m": the depth text, else the average; undefined if neither. */
export function toMelyseg(d: To["data"]) {
  const kiiras = d.melyseg ?? (d.atlagMelyseg != null ? `átlag ${szam(d.atlagMelyseg)} m` : undefined);
  const max = d.maxMelyseg != null ? `legmélyebb ${szam(d.maxMelyseg)} m` : undefined;
  return [kiiras, max].filter(Boolean).join(" · ") || undefined;
}

/** "partról minden halfajra · csónakból csak ragadozó halra"; one text if both are the same. */
export function toEjszaka(d: To["data"]) {
  const kis = (s: string) => s.charAt(0).toLocaleLowerCase(SITE_LOCALE) + s.slice(1);
  const p = d.ejszakaPartrol;
  const c = d.ejszakaCsonakbol;
  if (p && c && p === c) return `partról és csónakból is ${kis(p)}`;
  return [p && `partról ${kis(p)}`, c && `csónakból ${kis(c)}`].filter(Boolean).join(" · ") || undefined;
}

/* Stockings */

export type Telepites = CollectionEntry<"telepitesek">;

export async function telepitesek() {
  return (await getCollection("telepitesek")).sort((a, b) =>
    b.data.datum.localeCompare(a.data.datum),
  );
}

export const kerekit10 = (value: number) => Math.round(value / 10) * 10;

export type TelepitesTetel = Telepites["data"]["tetelek"][number];

/** Lake ids of one item: its own lakes, else the entry's lake; [] when not known. */
export const tetelTavak = (t: Telepites, tetel: TelepitesTetel) =>
  tetel.tavak.length ? tetel.tavak.map((r) => r.id) : t.data.to ? [t.data.to.id] : [];

/**
 * A lake's latest stocking and only its own items ("650 kg ponty · 200 kg amur"). A stocking
 * that names no lake counts for none (Norman, Tavak T3).
 */
export async function legutobbiTelepites(to: To) {
  for (const t of await telepitesek()) {
    const tetelek = t.data.tetelek.filter((tetel) => tetelTavak(t, tetel).includes(to.id));
    if (tetelek.length)
      return { datum: t.data.datum, mennyisegek: telepitesMennyisegek(t, tetelek) };
  }
}

/** Every lake a stocking went to, in lake order; [] when the source names none. */
export async function telepitesTavak(t: Telepites) {
  const ids = new Set(t.data.tetelek.flatMap((tetel) => tetelTavak(t, tetel)));
  return (await tavak()).filter((to) => ids.has(to.id));
}

/** Kilograms only: items given in pieces are counted apart (see `telepitesDb`). */
export const telepitesKg = (t: Telepites) =>
  t.data.tetelek.reduce((sum, tetel) => sum + (tetel.kg ?? 0), 0);

/** Items given in pieces only (no kg), per species: [{ halfaj: "süllő", db: 3000 }]. */
export function telepitesDb(t: Telepites) {
  const fajonkent = new Map<string, number>();
  for (const tetel of t.data.tetelek)
    if (tetel.kg == null && tetel.db != null)
      fajonkent.set(tetel.halfaj, (fajonkent.get(tetel.halfaj) ?? 0) + tetel.db);
  return [...fajonkent].map(([halfaj, db]) => ({ halfaj, db }));
}

/**
 * The items per species and unit, lakes added up: a split stocking ("2 000 db süllő a
 * Kertaljába, 1 000 a Szödönyibe") reads as one: "3 000 db süllő". kg wins over db.
 */
export function telepitesMennyisegek(t: Telepites, tetelek = t.data.tetelek) {
  const sorok = new Map<string, { halfaj: string; mennyiseg: number; egyseg: "kg" | "db" }>();
  for (const tetel of tetelek) {
    const egyseg = tetel.kg != null ? "kg" : "db";
    const mennyiseg = (egyseg === "kg" ? tetel.kg : tetel.db) as number;
    const kulcs = `${tetel.halfaj}|${egyseg}`;
    const sor = sorok.get(kulcs);
    if (sor) sor.mennyiseg += mennyiseg;
    else sorok.set(kulcs, { halfaj: tetel.halfaj, mennyiseg, egyseg });
  }
  return [...sorok.values()].map((s) => `${szam(s.mennyiseg, 0)} ${s.egyseg} ${s.halfaj}`);
}

/** "800 kg ponty" or "600 kg ponty és 200 kg amur" or "3 000 db süllő". */
export function telepitesCim(t: Telepites) {
  const parts = telepitesMennyisegek(t);
  return parts.length > 1
    ? `${parts.slice(0, -1).join(", ")} és ${parts.at(-1)}`
    : parts[0];
}

/** "Az Új-tóba", "A Kertalja-tóba és a Szödönyi-tóba", "Mindhárom tóba", "Tavainkba". */
export async function telepitesHova(t: Telepites) {
  const ide = await telepitesTavak(t);
  if (!ide.length) return "Tavainkba";
  if (ide.length > 2 && ide.length === (await tavak()).length) return "Mindhárom tóba";
  const nevek = ide.map((to) => `${nevelo(to.data.nev)} ${toba(to.data.nev)}`);
  return nagybetu(nevek.length > 1 ? `${nevek.slice(0, -1).join(", ")} és ${nevek.at(-1)}` : nevek[0]);
}

const sulySzoveg = (tetel: TelepitesTetel) =>
  tetel.atlagsulyIg ? `${szam(tetel.atlagsuly ?? 0)}–${szam(tetel.atlagsulyIg)}` : szam(tetel.atlagsuly ?? 0);

/** "Az Új-tóba, 2,5 kg-os átlagsúllyal – kb. 320 hal." */
export async function telepitesLeiras(t: Telepites) {
  const hova = await telepitesHova(t);
  const egy = t.data.tetelek.length === 1 ? t.data.tetelek[0] : undefined;
  // The fish count needs kg and a single average weight (not a range).
  const szamolhato = (tetel: TelepitesTetel) => tetel.kg != null && tetel.atlagsuly != null && !tetel.atlagsulyIg;
  if (egy?.atlagsuly) {
    const db = szamolhato(egy) ? kerekit10((egy.kg as number) / egy.atlagsuly) : undefined;
    return `${hova}, ${sulySzoveg(egy)} kg-os átlagsúllyal${db ? ` – kb. ${szam(db, 0)} hal` : ""}.`;
  }
  const db = t.data.tetelek.every(szamolhato)
    ? kerekit10(t.data.tetelek.reduce((s, tetel) => s + (tetel.kg as number) / (tetel.atlagsuly as number), 0))
    : undefined;
  return `${hova}${db ? `, kb. ${szam(db, 0)} hal` : ""}.`;
}

/** Lake name without "-tó", for tight places: "Kertalja-tó" → "Kertalja". */
export const toRovid = (nev: string) => nev.replace(/-tó$/, "");

/**
 * The archive's "Részlet": average weight(s), the fish count when it can be
 * reckoned, and the split by lake when one species went to several lakes:
 * "á. 2,5 kg · kb. 320 hal", "á. 1 kg / 4 kg", "2 000 db Kertalja · 1 000 db Szödönyi".
 */
export async function telepitesReszlet(t: Telepites) {
  const tetelek = t.data.tetelek;
  const reszek: string[] = [];
  const sulyok = [...new Set(tetelek.filter((x) => x.atlagsuly != null).map((x) => `${sulySzoveg(x)} kg`))];
  if (sulyok.length) reszek.push(`á. ${sulyok.join(" / ")}`);
  const egy = tetelek.length === 1 ? tetelek[0] : undefined;
  if (egy?.kg != null && egy.atlagsuly != null && !egy.atlagsulyIg) {
    reszek.push(`kb. ${szam(kerekit10(egy.kg / egy.atlagsuly), 0)} hal`);
  }
  // Split: the same species and unit in more than one lake (or lake group).
  const tonevek = new Map((await tavak()).map((to) => [to.id, toRovid(to.data.nev)]));
  const csoport = (x: TelepitesTetel) => `${x.halfaj}|${x.kg != null ? "kg" : "db"}`;
  const megosztott = tetelek.filter(
    (x) =>
      tetelek.filter((y) => csoport(y) === csoport(x)).length > 1 &&
      new Set(tetelek.filter((y) => csoport(y) === csoport(x)).map((y) => tetelTavak(t, y).join())).size > 1,
  );
  for (const x of megosztott) {
    const mennyiseg = x.kg != null ? `${szam(x.kg, 0)} kg` : `${szam(x.db as number, 0)} db`;
    const hol = tetelTavak(t, x).map((id) => tonevek.get(id) ?? id).join(", ");
    reszek.push(hol ? `${mennyiseg} ${hol}` : mennyiseg);
  }
  return reszek.join(" · ");
}

/** "9 telepítés · 5 640 kg + 3 000 db süllő" for one year's stockings. */
export function telepitesEvOsszesito(lista: Telepites[]) {
  const kg = lista.reduce((s, t) => s + telepitesKg(t), 0);
  const db = new Map<string, number>();
  for (const t of lista) for (const x of telepitesDb(t)) db.set(x.halfaj, (db.get(x.halfaj) ?? 0) + x.db);
  const darabos = [...db].map(([halfaj, n]) => `${szam(n, 0)} db ${halfaj}`);
  return [
    `${szam(lista.length, 0)} telepítés`,
    kg ? `${szam(kg, 0)} kg` : "",
    ...darabos.map((d) => `+ ${d}`),
  ]
    .filter(Boolean)
    .join(" · ")
    .replaceAll(" · +", " +");
}

export function kovetkezoTelepites(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return d ? datumHosszu({ y, m, d }) : `${y}. ${HONAPOK[m - 1]}`;
}

/* Szállás oldal */

/** The Szállás page's texts and photos (src/content/szallas/index.yaml, Keystatic). */
export async function szallasOldal() {
  const entry = await getEntry("szallas", "index");
  if (!entry) throw new Error("Hiányzik: src/content/szallas/index.yaml");
  return entry.data;
}

/**
 * Fills the "{name}" markers of a CMS text: `jelolok("Napijegy {ár}.", { ár: "2 500 Ft-tól" }, "Árak · H1")`.
 * An unknown marker, or one whose value is empty, is left out of the page (never a raw
 * "{…}") and the build warns, naming the place (Norman, 4b). The markers each field
 * accepts are listed in its Keystatic help text.
 */
export function jelolok(szoveg: string, ertekek: Record<string, string | undefined>, hol: string) {
  return szoveg.replace(/\{([^{}]*)\}/g, (_, nev: string) => {
    const ertek = Object.hasOwn(ertekek, nev) ? ertekek[nev] : undefined;
    if (!ertek) {
      console.warn(
        Object.hasOwn(ertekek, nev)
          ? `[BCM] „{${nev}}” üres (${hol}): az oldalon kimarad. Töltsd ki a hozzá tartozó mezőt.`
          : `[BCM] Ismeretlen jelölő „{${nev}}” (${hol}): az oldalon kimarad. Elérhető: ${Object.keys(ertekek).map((k) => `{${k}}`).join(", ")}.`,
      );
      return "";
    }
    return ertek;
  });
}

const IDOSZAK_EGYSEG = { eves: "év", egyszeri: "alkalom", naponta: "nap" } as const;

/** A price list item as "35 000 Ft / év" ("[ár] Ft" while it has no price). */
export function arEgyseggel(t: Ar) {
  const egyseg = t.data.egyseg ?? (t.data.idoszak ? IDOSZAK_EGYSEG[t.data.idoszak] : undefined);
  return egyseg ? `${ft(arOsszeg(t.data))} / ${egyseg}` : ft(arOsszeg(t.data));
}

/* Bookings (foglaltság) */

/**
 * A lodging's bookings (src/content/foglalasok/<szallas>.yaml), sorted by arrival, and
 * its "Frissítve" date. Nights from arrival up to (not including) departure are booked.
 * Overlapping bookings do not stop the build: they are reported in the build log.
 */
export async function foglalasok(szallas: string) {
  const entry = await getEntry("foglalasok", szallas);
  if (!entry) return { frissitve: undefined, lista: [] as { erkezes: string; tavozas: string }[] };
  const lista = [...entry.data.foglalasok].sort((a, b) => a.erkezes.localeCompare(b.erkezes));
  for (let i = 1; i < lista.length; i++) {
    const elozo = lista[i - 1];
    const ez = lista[i];
    if (ez.erkezes < elozo.tavozas) {
      console.warn(
        `[foglalasok/${szallas}] Átfedő foglalás: ${elozo.erkezes} – ${elozo.tavozas} és ${ez.erkezes} – ${ez.tavozas}.`,
      );
    }
  }
  return { frissitve: entry.data.frissitve, lista };
}

export type NapAllapot = "szabad" | "foglalt" | "erkezes" | "tavozas";
export type NaptarNap = { datum: string; nap: number; allapot: NapAllapot };
export type NaptarHonap = {
  /** "2026-11" */
  kulcs: string;
  ev: number;
  ho: number;
  /** Empty cells before the 1st (the week starts on Monday). */
  eltolas: number;
  napok: NaptarNap[];
};

const napHozzaad = ({ y, m, d }: Ymd, n: number): Ymd => {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
};

/**
 * Months for the occupancy calendar, from `kezdo`'s month on, `darab` of them. A night is
 * booked when arrival ≤ day < departure; a day's state comes from the night before and
 * its own night: both booked = foglalt, only its own = érkezés (booked from the arrival
 * time), only the one before = távozás (booked until the departure time; both times:
 * szallas.erkezesIdo / tavozasIdo), neither = szabad. A day between two
 * bookings back to back (one leaves, the next arrives) is foglalt: nobody else can come.
 */
export function naptarHonapok(lista: { erkezes: string; tavozas: string }[], kezdo: Ymd, darab: number) {
  const ejszakak = new Set<string>();
  for (const f of lista) {
    for (let nap = parseYmd(f.erkezes); ymdToString(nap) < f.tavozas; nap = napHozzaad(nap, 1)) {
      ejszakak.add(ymdToString(nap));
    }
  }
  const honapok: NaptarHonap[] = [];
  for (let i = 0; i < darab; i++) {
    const elso = new Date(Date.UTC(kezdo.y, kezdo.m - 1 + i, 1));
    const ev = elso.getUTCFullYear();
    const ho = elso.getUTCMonth() + 1;
    const hossz = new Date(Date.UTC(ev, ho, 0)).getUTCDate();
    const napok: NaptarNap[] = [];
    for (let d = 1; d <= hossz; d++) {
      const nap = { y: ev, m: ho, d };
      const ma = ejszakak.has(ymdToString(nap));
      const tegnap = ejszakak.has(ymdToString(napHozzaad(nap, -1)));
      const allapot: NapAllapot = ma && tegnap ? "foglalt" : ma ? "erkezes" : tegnap ? "tavozas" : "szabad";
      napok.push({ datum: ymdToString(nap), nap: d, allapot });
    }
    honapok.push({
      kulcs: `${ev}-${String(ho).padStart(2, "0")}`,
      ev,
      ho,
      eltolas: (elso.getUTCDay() + 6) % 7,
      napok,
    });
  }
  return honapok;
}

/* Competitions */

export type Verseny = CollectionEntry<"versenyek">;

export async function versenyek() {
  return (await getCollection("versenyek")).sort((a, b) =>
    a.data.kezdes.localeCompare(b.data.kezdes),
  );
}

const stamp = (date: Ymd, hhmm: string) => `${ymdToString(date)}T${hhmm}`;

export function versenyAllapot(v: Verseny, now = most()) {
  const current = stamp(now.datum, now.ido);
  if (current < v.data.kezdes) return "kovetkezo" as const;
  if (current <= v.data.vege) return "folyamatban" as const;
  return "lezart" as const;
}

/** "5 nap · 12. 08.00 – 16. 08.00", "24 óra · 10.00 – 10.00", "1 nap · 07.00 – 15.00" */
export function versenyIdotartam(v: Verseny) {
  const k = parseYmd(v.data.kezdes);
  const w = parseYmd(v.data.vege);
  const kIdo = ido(parseIdo(v.data.kezdes));
  const wIdo = ido(parseIdo(v.data.vege));
  const napok = napKulonbseg(k, w);
  const [kh, kp] = parseIdo(v.data.kezdes).split(":").map(Number);
  const [wh, wp] = parseIdo(v.data.vege).split(":").map(Number);
  const orak = (napok * 24 * 60 + (wh * 60 + wp) - (kh * 60 + kp)) / 60;
  if (napok >= 1 && orak <= 24) return `${szam(orak)} óra · ${kIdo} – ${wIdo}`;
  if (napok === 0) return `1 nap · ${kIdo} – ${wIdo}`;
  if (napok === 1) return `2 nap · ${kIdo} – ${wIdo}`;
  return `${napok + 1} nap · ${k.d}. ${kIdo} – ${w.d}. ${wIdo}`;
}

export function versenyNapok(v: Verseny) {
  return napKulonbseg(parseYmd(v.data.kezdes), parseYmd(v.data.vege)) + 1;
}

/**
 * A season in numbers: Versenyek, Versenynapok, Összes fogás, Legnagyobb hal. The last
 * two are `undefined` when no competition of the list has the figure.
 */
export function versenyStatok(lista: Verseny[]) {
  const kgList = lista.map((v) => v.data.fogottKg).filter((x): x is number => x != null);
  const halList = lista.map((v) => v.data.legnagyobbHal).filter((x): x is number => x != null);
  return [
    { cim: "Versenyek", ertek: szam(lista.length, 0) },
    { cim: "Versenynapok", ertek: szam(lista.reduce((s, v) => s + versenyNapok(v), 0), 0) },
    { cim: "Összes fogás", ertek: kgList.length ? `${szam(kgList.reduce((s, x) => s + x, 0))} kg` : undefined },
    { cim: "Legnagyobb hal", ertek: halList.length ? `${szam(Math.max(...halList))} kg` : undefined },
  ];
}

/** "nov. 7–9." or "máj. 31. – jún. 2." */
export function versenyDatumRovid(v: Verseny) {
  const k = parseYmd(v.data.kezdes);
  const w = parseYmd(v.data.vege);
  if (k.m === w.m) {
    return k.d === w.d
      ? `${HONAPOK_ROVID[k.m - 1]} ${k.d}.`
      : `${HONAPOK_ROVID[k.m - 1]} ${k.d}–${w.d}.`;
  }
  return `${HONAPOK_ROVID[k.m - 1]} ${k.d}. – ${HONAPOK_ROVID[w.m - 1]} ${w.d}.`;
}

/** "május 12–16.", "május 12." or "május 31. – június 2." (no year; month and day never split) */
export function versenyHonapNapok(v: Verseny) {
  const k = parseYmd(v.data.kezdes);
  const w = parseYmd(v.data.vege);
  const nap = (m: number, d: string) => `${HONAPOK[m - 1]} ${d}`;
  if (k.m === w.m) {
    return k.d === w.d ? nap(k.m, `${k.d}.`) : nap(k.m, `${k.d}–${w.d}.`);
  }
  return `${nap(k.m, `${k.d}.`)} – ${nap(w.m, `${w.d}.`)}`;
}

export function versenyDatumHosszu(v: Verseny) {
  const k = parseYmd(v.data.kezdes);
  const w = parseYmd(v.data.vege);
  if (k.y === w.y && k.m === w.m) {
    return k.d === w.d
      ? datumHosszu(k)
      : `${k.y}. ${HONAPOK[k.m - 1]} ${k.d}–${w.d}.`;
  }
  return `${datumHosszu(k)} – ${datumHosszu(w, k.y !== w.y)}`;
}

/* Blog */

export type Bejegyzes = CollectionEntry<"blog">;
export type BlogKategoria = Bejegyzes["data"]["kategoria"];

/** Blog categories in display order (chips, nav): key and name. Their description and
 *  gallery title are content: Blog (lista) → Kategóriák (véglegesítés 4c). "Egyéb" stays last. */
export const BLOG_KATEGORIAK: { slug: BlogKategoria; nev: string }[] = [
  { slug: "verseny", nev: "Verseny" },
  { slug: "eredmeny", nev: "Eredmény" },
  { slug: "telepites", nev: "Telepítés" },
  { slug: "fogas", nev: "Fogás" },
  { slug: "felhivas", nev: "Felhívás" },
  { slug: "egyesulet", nev: "Egyesület" },
  { slug: "galeria", nev: "Galéria" },
  { slug: "egyeb", nev: "Egyéb" },
];

export const KATEGORIAK = Object.fromEntries(BLOG_KATEGORIAK.map((k) => [k.slug, k.nev])) as Record<
  BlogKategoria,
  string
>;

export async function blogBejegyzesek() {
  return (await getCollection("blog")).sort((a, b) => b.data.datum.localeCompare(a.data.datum));
}

/** The categories that have posts, in display order, with their post count:
 *  one source for the category chips and the nav's Blog menu. */
export async function blogKategoriak() {
  const lista = await blogBejegyzesek();
  return BLOG_KATEGORIAK.map((k) => ({ ...k, db: lista.filter((b) => b.data.kategoria === k.slug).length })).filter(
    (k) => k.db > 0,
  );
}

/** The post's picture for lists: the cover, else the first gallery photo, else none. */
export const blogKep = (b: Bejegyzes) => b.data.borito ?? b.data.galeria?.[0]?.kep;

/** Number of gallery photos. */
export const kepSzam = (b: Bejegyzes) => b.data.galeria?.length ?? 0;

/** "More posts" under a post: the newest of its category first, then the newest of the
 *  rest; never the post itself. Fewer than `db` when there are not enough. */
export async function kapcsolodoBejegyzesek(b: Bejegyzes, db = 3) {
  const tobbi = (await blogBejegyzesek()).filter((x) => x.id !== b.id);
  const azonos = tobbi.filter((x) => x.data.kategoria === b.data.kategoria);
  return [...azonos, ...tobbi.filter((x) => x.data.kategoria !== b.data.kategoria)].slice(0, db);
}

/* FAQ */

export async function kiemeltKerdesek(limit = 4) {
  return (await getCollection("gyik", (e) => e.data.kiemelt))
    .sort((a, b) => a.data.sorrend - b.data.sorrend)
    .slice(0, limit);
}

/**
 * The FAQ categories in page order: key (`gyik.kategoria`) and label (Figma 992:308). A new
 * category is one line here and one option in Keystatic (véglegesítés 4.: list keys and
 * labels stay in code).
 */
export const GYIK_KATEGORIAK = [
  { kulcs: "jegyek", nev: "Jegyek és fizetés" },
  { kulcs: "szallas", nev: "Éjszaka és szállás" },
  { kulcs: "szabalyok", nev: "Szabályok" },
  { kulcs: "megkozelites", nev: "Megközelítés" },
  { kulcs: "egyeb", nev: "Egyéb" },
] as const;

/** /gyik: the categories with their questions (by `sorrend`); an empty category is left out. */
export async function gyikKategoriak() {
  const lista = (await getCollection("gyik")).sort((a, b) => a.data.sorrend - b.data.sorrend);
  return GYIK_KATEGORIAK.map((k) => ({ ...k, kerdesek: lista.filter((e) => e.data.kategoria === k.kulcs) })).filter(
    (k) => k.kerdesek.length > 0,
  );
}
