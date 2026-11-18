/**
 * Page metadata from the CMS (véglegesítés 3. kör): the site-wide „Webhely” singleton,
 * each page's `seo` group, and the share images. BaseHead fills in what a page leaves
 * empty (title → site name only, description → `webhely.leiras`, image → the default).
 * The SEO texts take the shared markers (seoJelolok; Norman, 11. 18.).
 */
import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { SeoProps } from "@/types.ts";
import {
  beallitasok,
  blogBejegyzesek,
  blogKep,
  jelolok,
  napijegyTol,
  megkozelites,
  tavak,
  tavolsagSzoveg,
  toEjszaka,
  type Bejegyzes,
} from "@/utils/bcm.ts";
import { OLDALAK, type OldalKulcs } from "@/utils/oldalak.ts";

export type Webhely = CollectionEntry<"webhely">["data"];

async function webhelyNyers(): Promise<Webhely> {
  const entry = await getEntry("webhely", "index");
  if (!entry) throw new Error("Hiányzik: src/content/webhely/index.json");
  return entry.data;
}

/**
 * The markers of the SEO texts and the front page (keystatic.config.tsx: JELOLOK_SUGO):
 * {ár} = the cheapest day ticket, {alapítás éve}, {távolság}, {tavak száma} (counted from
 * Tavak). Unknown or empty: left out, with a build warning (jelolok).
 */
export async function seoJelolok(): Promise<Record<string, string | undefined>> {
  const [site, beall, ar, lista] = await Promise.all([webhelyNyers(), beallitasok(), napijegyTol(), tavak()]);
  return {
    ár: ar,
    "alapítás éve": String(site.alapitasEve),
    távolság: tavolsagSzoveg(beall.tavolsag),
    "tavak száma": lista.length ? String(lista.length) : undefined,
  };
}

/** A SEO text with its markers filled in; empty stays empty (the fallback takes over). */
async function seoSzoveg<T extends string | undefined>(szoveg: T, hol: string): Promise<T> {
  return (szoveg ? jelolok(szoveg, await seoJelolok(), hol) : szoveg) as T;
}

/**
 * The markers of the FAQ answers (keystatic.config.tsx: GYIK_JELOLOK_SUGO): the SEO ones,
 * plus values that already live in the CMS, so an answer never repeats them by hand
 * (Norman, 11. 18.): payment, phone, the approach sentence and rows (by their label in
 * lower case, e.g. {parkolás}), the night rules per lake, and the Szállás texts.
 */
export async function gyikJelolok(): Promise<Record<string, string | undefined>> {
  const [alap, beall, lista, szallas, megk] = await Promise.all([
    seoJelolok(),
    beallitasok(),
    tavak(),
    oldal("szallas"),
    megkozelites(),
  ]);
  const kis = (t: string) => t.charAt(0).toLocaleLowerCase("hu") + t.slice(1);
  const ejszaka = lista
    .map((to) => {
      const e = toEjszaka(to.data);
      return e && `${to.data.nev}: ${e}`;
    })
    .filter(Boolean)
    .join("; ");
  return {
    ...alap,
    fizetés: beall.fizetes ? kis(beall.fizetes.replaceAll(" · ", ", ")) : undefined,
    telefon: beall.telefon,
    megközelítés: megk,
    ...Object.fromEntries(beall.megkozelitesSorok.map((s) => [s.cimke.toLocaleLowerCase("hu"), s.ertek])),
    éjszaka: ejszaka || undefined,
    sátrazás: szallas.satrazas?.bevezeto,
    áram: szallas.lakokocsi?.bevezeto,
    foglalás: szallas.foglalas?.cim,
  };
}

const htmlEscape = (t: string) =>
  t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/**
 * A FAQ answer as HTML (/gyik, the front page Gyors infó dialog): its markers filled in,
 * and „[Helykitöltő …]” in orange (.helykitolto) until the real answer arrives.
 */
export async function gyikValasz(k: CollectionEntry<"gyik">) {
  const ertekek = Object.fromEntries(
    Object.entries(await gyikJelolok()).map(([nev, v]) => [nev, v && htmlEscape(v)]),
  );
  const html = jelolok(k.rendered?.html ?? "", ertekek, `GYIK „${k.id}” → Válasz`);
  return helykitoltoHtml(html);
}

/** „[Helykitöltő …]” in a CMS HTML text in orange (.helykitolto) until the real text arrives. */
export const helykitoltoHtml = (html: string) =>
  html.replace(/\[Helykitöltő[^\]]*\]/g, '<span class="helykitolto">$&</span>');

/**
 * The Egyesület singleton (src/content/egyesulet-oldal/index.md): its fields, the story
 * (the Markdown body) as HTML with placeholders in orange, and the header markers
 * (the SEO ones): `const { lap, tortenet, j } = await egyesulet()`.
 */
export async function egyesulet() {
  const [entry, ertekek] = await Promise.all([getEntry("egyesuletOldal", "index"), seoJelolok()]);
  if (!entry) throw new Error("Hiányzik: src/content/egyesulet-oldal/index.md");
  return {
    lap: entry.data,
    tortenet: helykitoltoHtml(entry.rendered?.html ?? ""),
    j: (szoveg: string, hol: string) => jelolok(szoveg, ertekek, `Egyesület → ${hol}`),
  };
}

/**
 * Any „[…]” in a CMS HTML text in orange (.helykitolto): the legal texts of Adatvédelem
 * and Impresszum are placeholders in square brackets until the legal review (tisztázandó 31–32).
 */
export const szogletesHtml = (html: string) =>
  html.replace(/\[[^\]<>]*\]/g, '<span class="helykitolto">$&</span>');

/**
 * The markers of the Impresszum values (keystatic.config.tsx: IMPRESSZUM_JELOLOK_SUGO): the
 * SEO ones, plus {adószám}, {telefon}, {e-mail}, {cím} from Beállítások → Elérhetőség.
 */
export async function impresszumJelolok(): Promise<Record<string, string | undefined>> {
  const [alap, beall] = await Promise.all([seoJelolok(), beallitasok()]);
  return { ...alap, adószám: beall.adoszam, telefon: beall.telefon, "e-mail": beall.email, cím: beall.cim };
}

/** Impresszum: its fields and a marker filler, `j(ertek, "Az egyesület → Adószám")`. */
export async function impresszum() {
  const [lap, ertekek] = await Promise.all([oldal("impresszumOldal"), impresszumJelolok()]);
  return { lap, j: (szoveg: string, hol: string) => jelolok(szoveg, ertekek, `Impresszum → ${hol}`) };
}

/**
 * Adatvédelem: its fields, the header markers (the SEO ones), and the Markdown body as
 * sections – split at every „##” – with „[…]” in orange.
 */
export async function adatvedelem() {
  const [entry, ertekek] = await Promise.all([getEntry("adatvedelemOldal", "index"), seoJelolok()]);
  if (!entry) throw new Error("Hiányzik: src/content/adatvedelem-oldal/index.md");
  const html = szogletesHtml(entry.rendered?.html ?? "");
  const szakaszok = html
    .split(/(?=<h2[\s>])/)
    .filter((d) => d.trim())
    .map((d) => {
      const m = d.match(/^<h2(?: id="([^"]*)")?>([\s\S]*?)<\/h2>/);
      return { id: m?.[1], cimHtml: m?.[2], torzs: m ? d.slice(m[0].length) : d };
    });
  return {
    lap: entry.data,
    szakaszok,
    j: (szoveg: string, hol: string) => jelolok(szoveg, ertekek, `Adatvédelem → ${hol}`),
  };
}

/** The „Webhely” singleton; its default description with the markers filled in. */
export async function webhely(): Promise<Webhely> {
  const site = await webhelyNyers();
  return { ...site, leiras: await seoSzoveg(site.leiras, "Webhely → Alapértelmezett leírás") };
}

/** A page singleton's data (véglegesítés 4. kör): `const lap = await oldal("arakOldal")`. */
export async function oldal<K extends OldalKulcs>(kulcs: K): Promise<CollectionEntry<K>["data"]> {
  const entry = await getEntry(kulcs as "fooldal", "index");
  if (!entry) throw new Error(`Hiányzik: a(z) „${kulcs}” oldal singletonja (src/content/…/index).`);
  return entry.data as CollectionEntry<K>["data"];
}

/**
 * The front page singleton and its markers (keystatic.config.tsx: FOOLDAL_JELOLOK_SUGO):
 * `const { lap, j } = await fooldal(); j(lap.tavak.cim, "Tavaink → Cím")`.
 */
export async function fooldal() {
  const [lap, ertekek] = await Promise.all([oldal("fooldal"), seoJelolok()]);
  return { lap, j: (szoveg: string, hol: string) => jelolok(szoveg, ertekek, `Főoldal → ${hol}`) };
}

async function oldalSeo(kulcs: OldalKulcs) {
  return (await oldal(kulcs as "fooldal")).seo;
}

/* Share images: one key per image, served by src/pages/megosztas/[kulcs].jpg.ts as a
   1200 × 630 crop. The same map decides which pages have their own image. */

let kepek: Promise<Map<string, ImageMetadata>> | undefined;

export function megosztasiKepek() {
  kepek ??= (async () => {
    const m = new Map<string, ImageMetadata>();
    m.set("alap", (await webhely()).megosztasiKep);
    for (const { kulcs, mappa } of OLDALAK) {
      const kep = (await oldalSeo(kulcs)).kep;
      if (kep) m.set(mappa, kep);
    }
    // /tavak: without its own share image, the aerial photo (Tavak T2).
    if (!m.has("tavak-oldal")) {
      const legifoto = (await oldal("tavakOldal")).legifoto.kep;
      if (legifoto) m.set("tavak-oldal", legifoto);
    }
    for (const b of await blogBejegyzesek()) {
      const kep = b.data.seo.kep ?? blogKep(b);
      if (kep) m.set(`blog-${b.id}`, kep);
    }
    for (const o of await getCollection("oldalak")) {
      if (o.data.seo.kep) m.set(`szabalyzat-${o.id}`, o.data.seo.kep);
    }
    return m;
  })();
  return kepek;
}

export const megosztasUrl = (kulcs: string) => `/megosztas/${kulcs}.jpg`;

async function kepUrl(kulcs: string) {
  return (await megosztasiKepek()).has(kulcs) ? megosztasUrl(kulcs) : undefined;
}

/** A page singleton's metadata: `<Layout {...await oldalMeta("arakOldal")}>`. */
export async function oldalMeta(kulcs: OldalKulcs): Promise<SeoProps> {
  const seo = await oldalSeo(kulcs);
  const mappa = OLDALAK.find((o) => o.kulcs === kulcs)!.mappa;
  return {
    title: await seoSzoveg(seo.cim, `${mappa} → SEO → Cím`),
    description: await seoSzoveg(seo.leiras, `${mappa} → SEO → Leírás`),
    image: await kepUrl(mappa),
    noindex: seo.noindex || undefined,
  };
}

/** A blog post: its title, excerpt and image, unless the `seo` group overrides them. */
export async function blogMeta(b: Bejegyzes): Promise<SeoProps> {
  return {
    title: (await seoSzoveg(b.data.seo.cim, `Blog „${b.id}” → SEO → Cím`)) ?? b.data.cim,
    description: (await seoSzoveg(b.data.seo.leiras, `Blog „${b.id}” → SEO → Leírás`)) ?? b.data.kivonat,
    image: await kepUrl(`blog-${b.id}`),
    type: "article",
  };
}

/** A rule book (`oldalak`): its title and description, unless `seo` overrides them. */
export async function szabalyzatMeta(o: CollectionEntry<"oldalak">): Promise<SeoProps> {
  return {
    title: (await seoSzoveg(o.data.seo.cim, `Szabályzat „${o.id}” → SEO → Cím`)) ?? o.data.cim,
    description: (await seoSzoveg(o.data.seo.leiras, `Szabályzat „${o.id}” → SEO → Leírás`)) ?? o.data.leiras,
    image: await kepUrl(`szabalyzat-${o.id}`),
  };
}
