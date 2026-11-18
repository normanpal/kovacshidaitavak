import { defineCollection, reference, type ImageFunction } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// A Keystatic date/datetime mezője a YAML-ben dátumszerű szkalárt ír (pl.
// 2027-05-12T08:00:00.000Z – idézőjel és a "T" utáni rész a mezőtől függ), amit a
// betöltő natív Date-ként olvas vissza – ezért a kötött ISO-string előtt
// visszaalakítjuk szöveggé. A Keystatic a budapesti falióra-időt (nincs benne
// valódi időzóna) úgy menti, hogy a "Z"-s UTC-óra számjegyei megegyeznek a
// budapesti idő számjegyeivel ("2027-05-12T08:00" → "…T08:00:00.000Z", nem a
// tényleges UTC-eltolással) – a Date.toISOString() ezért pontosan visszaadja az
// eredeti falióra-időt, nyári/téli időszámítástól függetlenül.
const dateLike = (regex: RegExp, message: string, length: number) =>
  z.preprocess(
    (value) => (value instanceof Date ? value.toISOString().slice(0, length) : value),
    z.string().regex(regex, message),
  );
const datum = dateLike(/^\d{4}-\d{2}-\d{2}$/, "Dátum: ÉÉÉÉ-HH-NN", 10);
const datumIdo = dateLike(
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/,
  "Dátum és idő: ÉÉÉÉ-HH-NNTÓÓ:PP",
  16,
);
const honapNap = z.string().regex(/^\d{2}-\d{2}$/, "Hónap és nap: HH-NN");
const ora = z.string().regex(/^\d{2}:\d{2}$/, "Idő: ÓÓ:PP");

// A Keystatic az üres szövegmezőt ""-ként, az üres képmezőt null-ként menti: nincs megadva.
const nincs = (value: unknown) => (value === "" || value === null ? undefined : value);
const szovegOpt = z.preprocess(nincs, z.string().optional());
const szamOpt = z.preprocess(nincs, z.number().positive().optional());
const szazalekOpt = z.preprocess(nincs, z.number().min(0).max(100).optional());

/** „Keresők és megosztás” (keystatic.config.tsx: seoMezok). Minden mező opcionális. */
const seo = (image: ImageFunction) =>
  z
    .object({
      cim: szovegOpt,
      leiras: szovegOpt,
      kep: z.preprocess(nincs, image().optional()),
      noindex: z.boolean().default(false),
    })
    .default({ noindex: false });

const webhely = defineCollection({
  loader: glob({ pattern: "index.json", base: "./src/content/webhely" }),
  schema: ({ image }) =>
    z.object({
      nev: z.string(),
      egyesuletNeve: z.string(),
      alapitasEve: z.number().int(),
      szlogen: z.string(),
      leiras: z.string(),
      megosztasiKep: image(),
      facebook: z.preprocess(nincs, z.string().url().optional()),
      instagram: z.preprocess(nincs, z.string().url().optional()),
      labjegyzet: szovegOpt,
    }),
});

/** Fejléc (keystatic.config.tsx: fejlecMezok). */
const fejlec = z.object({ cimke: z.string(), cim: z.string(), bevezeto: szovegOpt });

/** Fotósáv (keystatic.config.tsx: fotosavMezo): kép nélkül a sáv elmarad. */
const fotosav = (image: ImageFunction) =>
  z.object({ kep: z.preprocess(nincs, image().optional()), felirat: szovegOpt }).default({});

/** Egy oldal saját singletonja (src/content/<mappa>/index.json), a `seo` mellett a saját mezőivel. */
const oldalSingleton = <T extends z.ZodRawShape = {}>(mappa: string, mezok?: (image: ImageFunction) => T) =>
  defineCollection({
    loader: glob({ pattern: "index.json", base: `./src/content/${mappa}` }),
    schema: ({ image }) => z.object({ seo: seo(image), ...(mezok ? mezok(image) : ({} as T)) }),
  });

/** A blog kategóriáinak kulcsai, a megjelenés sorrendjében (nevük: src/utils/bcm.ts). */
export const BLOG_KATEGORIA_KULCSOK = [
  "verseny",
  "eredmeny",
  "telepites",
  "fogas",
  "felhivas",
  "egyesulet",
  "galeria",
  "egyeb",
] as const;

/** Telepítések – keystatic.config.tsx: telepitesekOldalMezok. */
const telepitesekOldalMezok = (image: ImageFunction) => ({
  fejlec,
  fotosav: fotosav(image),
  archivum: z.object({ cimke: z.string(), cim: z.string() }),
});

/** Versenyek – keystatic.config.tsx: versenyekOldalMezok. */
const versenyekOldalMezok = (image: ImageFunction) => ({
  fejlec,
  naptar: z.object({ utanaCim: z.string() }),
  uresAllapot: z.string(),
  szezonVege: z.object({
    cim: z.string(),
    kovetkezoCimke: z.string(),
    koszonet: z.string(),
    szoveg: szovegOpt,
    szamokCimke: z.string(),
  }),
  fotosav: fotosav(image),
  nevezes: z.object({ cim: z.string(), pontok: z.array(z.string()).default([]) }),
  eredmenyek: z.object({ cimke: z.string(), cim: z.string() }),
});

/** Blog (lista) – keystatic.config.tsx: blogOldalMezok; kategóriánként rögzített csoport. */
const blogOldalMezok = () => ({
  fejlec,
  kategoriak: z.object(
    Object.fromEntries(
      BLOG_KATEGORIA_KULCSOK.map((k) => [k, z.object({ leiras: z.string(), galeriaCim: z.string() })]),
    ) as Record<(typeof BLOG_KATEGORIA_KULCSOK)[number], z.ZodObject<{ leiras: z.ZodString; galeriaCim: z.ZodString }>>,
  ),
});

/** Tavak (/tavak) – keystatic.config.tsx: tavakOldalMezok. A tavak adatai a `tavak` gyűjteményben. */
const tavakOldalMezok = (image: ImageFunction) => {
  const szempont = z.object({ cim: z.string(), magyarazat: szovegOpt });
  return {
    fejlec,
    legifoto: fotosav(image),
    egyPillantasra: z.object({
      cimke: z.string(),
      cim: z.string(),
      terulet: szempont,
      melyseg: szempont,
      keletkezes: szempont,
      ejszaka: szempont,
    }),
    indulasElott: z.object({
      cimke: z.string(),
      cim: z.string(),
      linkek: z.array(z.object({ cim: z.string(), szoveg: szovegOpt, link: z.string() })).default([]),
    }),
  };
};

/** Kapcsolat (/kapcsolat) – keystatic.config.tsx: kapcsolatOldalMezok. Az adatok a `beallitasok`-ban. */
const kapcsolatOldalMezok = () => {
  const szakasz = { cimke: z.string(), cim: z.string() };
  return {
    fejlec,
    elerhetosegek: z.object({ emailSzoveg: szovegOpt, facebookSzoveg: szovegOpt }),
    nyitvatartas: z.object({ ...szakasz, szoveg: szovegOpt, linkSzoveg: szovegOpt, link: szovegOpt }),
    megkozelites: z.object({ ...szakasz, terkepFelirat: szovegOpt }),
    gyik: z.object(szakasz),
  };
};

/** GYIK (/gyik) – keystatic.config.tsx: gyikOldalMezok. A kérdések: a `gyik` gyűjtemény. */
const gyikOldalMezok = () => ({
  fejlec,
  kerdesedMaradt: z.object({ cimke: z.string(), cim: z.string() }),
});

/** A főoldal szolgáltatás-ikonjai (src/components/content/MiertNalunk.astro: IKONOK). */
export const FOOLDAL_IKONOK = [
  "sator",
  "aram",
  "zuhany",
  "wc",
  "bufe",
  "vendeghaz",
  "halorhaz",
  "lakokocsi",
  "horgaszhely",
  "parkolo",
  "elsosegely",
  "info",
] as const;

/** Főoldal (/) – keystatic.config.tsx: fooldalMezok. A H1 saját mező, a nagy sor a Webhely szlogenje. */
const fooldalMezok = () => {
  const cimkeCim = { cimke: z.string(), cim: z.string() };
  return {
    hero: z.object({
      h1: z.string(),
      bevezeto: z.string(),
      kiemelesek: z.array(z.string()).default([]),
      video: szovegOpt,
      poster: szovegOpt,
      felirat: szovegOpt,
    }),
    gyorsInfo: z.object({ cimke: z.string(), gyikCim: z.string() }),
    tavak: z.object({
      ...cimkeCim,
      bevezeto: szovegOpt,
    }),
    miertNalunk: z.object({
      ...cimkeCim,
      igeretek: z
        .array(z.object({ cim: z.string(), szoveg: z.string(), linkSzoveg: szovegOpt, link: szovegOpt }))
        .default([]),
      szolgaltatasokCim: z.string(),
      szolgaltatasok: z
        .array(z.object({ ikon: z.enum(FOOLDAL_IKONOK), cim: z.string(), szoveg: szovegOpt }))
        .default([]),
    }),
    szallas: z.object({ ...cimkeCim, bevezeto: szovegOpt }),
    cta: z.object({ cim: z.string(), bevezeto: szovegOpt, terkepFelirat: szovegOpt }),
    blog: z.object(cimkeCim),
    tamogatas: z.object({ ...cimkeCim, szoveg: szovegOpt }),
  };
};

/** Jegyek és árak (/arak) – keystatic.config.tsx: arakOldalMezok. */
const arakOldalMezok = (image: ImageFunction) => ({
  fejlec,
  feltetelek: z.object({ cim: z.string(), lista: z.array(z.string()), kulsosSor: szovegOpt }),
  fotosavFejlec: fotosav(image),
  napijegyek: z.object({ cim: z.string(), partoloCim: z.string(), sportCim: z.string() }),
  fotosavNapijegyek: fotosav(image),
  engedelyek: z.object({ cim: z.string(), bevezeto: szovegOpt, megjegyzes: szovegOpt }),
  dijak: z.object({ cim: z.string() }),
  fotosavHorgaszido: fotosav(image),
  horgaszido: z.object({ cim: z.string(), tablaCim: z.string(), megjegyzes: szovegOpt }),
  tagsag: z.object({ cim: z.string(), szoveg: szovegOpt, dijCimke: z.string() }),
  nyitvatartas: z.object({ cim: z.string(), bevezeto: szovegOpt, megjegyzes: szovegOpt }),
  szallasUtalas: z.object({ cimke: z.string(), cim: z.string(), szoveg: szovegOpt }),
});

const beallitasok = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/beallitasok" }),
  schema: ({ image }) => z.object({
    telefon: z.string(),
    email: z.string(),
    cim: z.string(),
    telepules: z.string(),
    // „Harkánytól 4 km”: az egyetlen forrás; a szövegekben a {távolság} jelölő.
    tavolsag: z.object({ km: z.number().positive(), honnan: z.string() }),
    megkozelites: z.string(),
    // Kapcsolat → Megközelítés: az első sor a `tavolsag`-ból jön, ez a lista csak a többi.
    megkozelitesSorok: z.array(z.object({ cimke: z.string(), ertek: z.string() })).default([]),
    terkepUrl: z.string().url(),
    // Statikus térképkép (Kapcsolat, főoldali CTA); üresen a térkép elmarad. A jelölő a
    // kódban, a kép bal felső sarkától %-ban; a forrás a képaláírásba kerül (licenc).
    terkepKep: z.preprocess(nincs, image().optional()),
    terkepForras: szovegOpt,
    terkepJelolo: z
      .object({ x: szazalekOpt, y: szazalekOpt, felirat: szovegOpt })
      .default({}),
    adoszam: z.string(),
    fizetes: z.string(),
    // A Keystatic az üres számmezőt null-ként írja. Csak a két érték együtt számít.
    koordinata: z
      .object({
        szelesseg: z.number().min(-90).max(90).nullable().optional(),
        hosszusag: z.number().min(-180).max(180).nullable().optional(),
      })
      .optional(),
    tagfelveteliDij: z.number().int().nonnegative(),
    // Az Egyesület „Számok” sora; üresen a cella elmarad.
    tagokSzama: z.preprocess(nincs, z.number().int().positive().optional()),
    // Az Árak oldalon: „Minden ár bruttó. Frissítve: [dátum].”
    arakFrissitve: datum,
    horgaszidoNappal: z.string(),
    horgaszidoEjszaka: z.string(),
    nyitvatartas: z
      .array(
        z.object({
          nev: z.string(),
          kezdet: honapNap,
          veg: honapNap,
          nyit: ora,
          zar: ora,
        }),
      )
      .min(1),
  }),
});

// Egy fájl = egy ár (src/content/arlista/<azonosító>.yaml). Az azonosító a névből
// képzett fájlnév; a kód erre hivatkozik, ahol egy konkrét tétel kell (pl. a szállás
// ikonjai, a nav „24 órás” ára).
export const ARLISTA_KATEGORIAK = [
  "napijegy-partolo",
  "napijegy-sport",
  "teruleti-engedely",
  "kiegeszito",
  "szallas",
] as const;

// A Keystatic a kitöltetlen integer mezőt nem null-ként írja, hanem elhagyja a
// kulcsot – ezért .optional() is kell a .nullable() mellé.
const forint = z.number().int().nonnegative();
// A választó üres („—”) értéke "": nincs megadva.
const ures = (value: unknown) => (value === "" ? undefined : value);

const arlista = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/arlista" }),
  schema: z
    .object({
      nev: z.string(),
      kategoria: z.enum(ARLISTA_KATEGORIAK),
      // Üresen: helykitöltő („[ár] Ft”). Engedélynél nincs: az összetevőkből számolódik.
      ar: forint.nullable().optional(),
      feltetelek: z.array(z.string()).default([]),
      osszetevok: z
        .array(
          z.object({
            nev: z.string(),
            ar: forint,
            megjegyzes: z.string().optional(),
          }),
        )
        .default([]),
      idoszak: z.preprocess(ures, z.enum(["eves", "egyszeri", "naponta"]).optional()),
      egyseg: z.string().optional(),
      megjegyzes: z.string().optional(),
      sorrend: z.number().int().default(0),
    })
    .superRefine((t, ctx) => {
      if (t.kategoria !== "teruleti-engedely") return;
      if (!t.osszetevok.length) {
        ctx.addIssue({ code: "custom", path: ["osszetevok"], message: "Az engedélynek legalább egy összetevő kell – a végösszeg ebből számolódik." });
      }
      if (t.ar != null) {
        ctx.addIssue({ code: "custom", path: ["ar"], message: "Engedélynél az ár üresen marad – a végösszeg az összetevőkből számolódik." });
      }
    }),
});

// Foglaltság szállásonként: src/content/foglalasok/<szállás>.yaml (most: vendeghaz).
// Csak dátumok – a fájl és a naptár nyilvános, személyes adat nincs benne. Az érkezés
// és a távozás közti éjszakák foglaltak. Az átfedést nem a séma, hanem a
// `foglalasok()` függvény jelzi (figyelmeztetés, a build nem áll le).
const foglalasok = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/foglalasok" }),
  schema: z.object({
    frissitve: datum,
    foglalasok: z
      .array(
        z
          .object({ erkezes: datum, tavozas: datum })
          .refine((f) => f.tavozas > f.erkezes, {
            message: "A távozásnak az érkezés utáni napra vagy későbbre kell esnie.",
            path: ["tavozas"],
          }),
      )
      .default([]),
  }),
});

// A Szállás oldal szövegei és fotói (src/content/szallas/index.yaml, Keystatic-singleton).
// Az árak nem itt vannak, hanem az arlistában; a szabályok szövegében a „{ár}” helyére
// a vendégház arlistás ára kerül.
export const SZALLAS_IKONOK = ["vendeghaz", "horgaszhely", "agy", "aram", "sator", "lakokocsi"] as const;
const szallas = defineCollection({
  loader: glob({ pattern: "index.yaml", base: "./src/content/szallas" }),
  schema: ({ image }) =>
    z.object({
      seo: seo(image),
      fejlec,
      fotosavVendeghaz: fotosav(image),
      vendeghaz: z.object({
        cim: z.string(),
        bevezeto: z.string(),
        jellemzok: z
          .array(z.object({ ikon: z.enum(SZALLAS_IKONOK), cim: z.string(), szoveg: z.string() }))
          .default([]),
        szabalyok: z
          .array(z.object({ cim: z.string(), szoveg: z.string(), kiegeszites: z.string().optional() }))
          .default([]),
        fontos: z.string().optional(),
        fotok: z.array(z.object({ kep: image(), felirat: z.string().optional() })).default([]),
      }),
      erkezesIdo: ora,
      tavozasIdo: ora,
      foglaltsag: z.object({ cimke: z.string(), cim: z.string(), hivasSzoveg: z.string() }),
      fotosavSatrazas: fotosav(image),
      satrazas: z.object({ cim: z.string(), bevezeto: z.string(), feltetelek: z.array(z.string()).default([]) }),
      lakokocsi: z.object({ cim: z.string(), bevezeto: z.string(), feltetelek: z.array(z.string()).default([]) }),
      foglalas: z.object({ cimke: z.string(), cim: z.string(), megjegyzes: szovegOpt }),
      fooldaliFotok: z.array(z.object({ kep: image(), felirat: szovegOpt })).default([]),
    }),
});

const tavak = defineCollection({
  // Mappánkénti: <slug>/index.md, a bejegyzés saját képeivel együtt (Keystatic).
  loader: glob({ pattern: "*/index.md", base: "./src/content/tavak" }),
  schema: ({ image }) =>
    z.object({
      nev: z.string(),
      sorrend: z.number().int(),
      rovidLeiras: z.string(),
      terulet: z.number().positive(),
      keletkezes: z.number().int(),
      // A kiíráshoz („átlag 1,8 m”); a számok a /tavak sávjaihoz és a „legmélyebb pont”-hoz.
      melyseg: szovegOpt,
      atlagMelyseg: szamOpt,
      maxMelyseg: szamOpt,
      jelleg: szovegOpt,
      viztercod: szovegOpt,
      kiemelesek: z.array(z.string()).max(3).default([]),
      // A jelölő bal felső sarka a /tavak légifotóján, %-ban (tavakOldal.legifoto).
      terkepX: szazalekOpt,
      terkepY: szazalekOpt,
      halfajok: z.array(z.string()).optional(),
      horgaszhelyek: z.number().int().optional(),
      // Árak oldal, „Éjszaka, tavanként”. Üresen: a tó kimarad a táblából.
      ejszakaPartrol: z.string().optional(),
      ejszakaCsonakbol: z.string().optional(),
      fotok: z.array(z.object({ kep: image(), felirat: szovegOpt })).default([]),
      seo: seo(image),
    }),
});

const telepitesek = defineCollection({
  // .yaml, nem .md: nincs hosszú szöveg, csak adat (Keystatic-kompatibilitás).
  // Mappánkénti: <slug>/index.yaml, a bejegyzés saját fotójával együtt.
  loader: glob({ pattern: "*/index.yaml", base: "./src/content/telepitesek" }),
  schema: ({ image }) =>
    z.object({
      datum,
      // A tó, ha minden tétel ide ment. Üresen: a tételek saját tavai, vagy ha azok
      // sincsenek, „tavainkba” (a régi oldal több bejegyzése nem nevezi meg a tavat).
      to: z.preprocess((v) => (v === "" || v === null ? undefined : v), reference("tavak").optional()),
      tetelek: z
        .array(
          z
            .object({
              halfaj: z.string(),
              // Legalább az egyik kell (lásd lent); a darabos tétel pl. előnevelt süllő.
              kg: z.number().positive().nullable().optional(),
              db: z.number().int().positive().nullable().optional(),
              atlagsuly: z.number().positive().nullable().optional(),
              // Tartomány felső határa: „2–2,5 kg”.
              atlagsulyIg: z.number().positive().nullable().optional(),
              // Ha a tétel nem a bejegyzés tavába ment, vagy több tóba közösen
              // (megosztás nélkül, pl. „20 mázsa a Kertalja- és a Szödönyi-tóba”).
              tavak: z.array(reference("tavak")).default([]),
            })
            .refine((t) => t.kg != null || t.db != null, {
              message: "A tételnél a kg vagy a db közül legalább az egyik kell.",
              path: ["kg"],
            }),
        )
        .min(1),
      megjegyzes: z.string().optional(),
      foto: image().optional(),
      fotoFelirat: z.string().optional(),
      blogbejegyzes: reference("blog").optional(),
      // A Keystatic az üres szövegmezőt ""-ként menti: nincs megadva.
      kovetkezo: z.preprocess(
        ures,
        z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/, "ÉÉÉÉ-HH vagy ÉÉÉÉ-HH-NN").optional(),
      ),
      kovetkezoMegjegyzes: z.string().optional(),
    }),
});

const versenyek = defineCollection({
  // .yaml, nem .md: nincs hosszú szöveg, csak adat (Keystatic-kompatibilitás).
  loader: glob({ pattern: "*.yaml", base: "./src/content/versenyek" }),
  schema: z.object({
    nev: z.string(),
    to: reference("tavak"),
    kezdes: datumIdo,
    vege: datumIdo,
    kiiras: z.string().optional(),
    gyoztes: z.string().optional(),
    fogottKg: z.number().nonnegative().optional(),
    legnagyobbHal: z.number().positive().optional(),
    beszamolo: reference("blog").optional(),
  }),
});

const blog = defineCollection({
  // Mappánkénti: <slug>/index.md, a bejegyzés saját képeivel együtt (Keystatic).
  loader: glob({ pattern: "*/index.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      cim: z.string(),
      datum,
      kategoria: z.enum(BLOG_KATEGORIA_KULCSOK),
      kivonat: z.string(),
      borito: image().optional(),
      galeria: z
        .array(z.object({ kep: image(), felirat: z.string().optional() }))
        .optional(),
      regiUrl: z.string().optional(),
      seo: seo(image),
    }),
});

const gyik = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/gyik" }),
  schema: z.object({
    kerdes: z.string(),
    kategoria: z.enum(["jegyek", "szallas", "szabalyok", "megkozelites", "egyeb"]),
    sorrend: z.number().int(),
    kiemelt: z.boolean().default(false),
    linkSzoveg: szovegOpt,
    link: szovegOpt,
  }),
});

/**
 * Egyesület (/egyesulet) – keystatic.config.tsx: egyesuletOldal. Az egyetlen Markdown-törzsű
 * oldal-singleton (src/content/egyesulet-oldal/index.md): a törzs a történet szövege.
 */
const egyesuletOldal = defineCollection({
  loader: glob({ pattern: "index.md", base: "./src/content/egyesulet-oldal" }),
  schema: ({ image }) =>
    z.object({
      seo: seo(image),
      fejlec,
      szamok: z.object({ alapitas: z.string(), tavak: z.string(), tagok: z.string() }),
      tortenet: z.object({
        cimke: z.string(),
        cim: z.string(),
        archivKep: z.preprocess(nincs, image().optional()),
        archivFelirat: szovegOpt,
      }),
      merfoldkovek: z
        .object({
          cimke: z.string(),
          lista: z.array(z.object({ ev: z.number().int(), szoveg: z.string() })).default([]),
        })
        .transform((m) => ({ ...m, lista: [...m.lista].sort((a, b) => a.ev - b.ev) })),
      tagsag: z.object({ cimke: z.string(), cim: z.string(), bevezeto: szovegOpt, dijCimke: z.string() }),
      vezetoseg: z.object({ cimke: z.string(), cim: z.string() }),
      halor: z.object({ cimke: z.string(), cim: z.string(), szoveg: szovegOpt, gomb: z.string() }),
      dokumentumok: z.object({
        cimke: z.string(),
        egySzazalek: z.string(),
        impresszumLeiras: szovegOpt,
      }),
    }),
});

/** Üres dátummező (Keystatic: null) = nincs megadva; az oldalon narancs helykitöltő. */
const datumOpt = z.preprocess(nincs, datum.optional());

/**
 * Adatvédelem (/adatvedelem) – keystatic.config.tsx: adatvedelemOldal. Markdown-törzsű
 * singleton (src/content/adatvedelem-oldal/index.md): a törzs a tájékoztató, Címsor 2 = szakasz.
 */
const adatvedelemOldal = defineCollection({
  loader: glob({ pattern: "index.md", base: "./src/content/adatvedelem-oldal" }),
  schema: ({ image }) =>
    z.object({ seo: seo(image), fejlec, hatalyos: datumOpt, modositva: datumOpt }),
});

/**
 * Impresszum (/impresszum) – keystatic.config.tsx: impresszumMezok. Blokkok: cím, és adatsorok
 * (címke + érték) vagy egy rövid szöveg. Az értékben jelölők: {adószám}, {telefon}, {e-mail},
 * {cím} (Beállítások).
 */
const impresszumMezok = () => ({
  fejlec,
  modositva: datumOpt,
  blokkok: z
    .array(
      z.object({
        cim: z.string(),
        sorok: z.array(z.object({ cimke: z.string(), ertek: z.string() })).default([]),
        szoveg: szovegOpt,
      }),
    )
    .default([]),
});

/** 404 – keystatic.config.tsx: nemTalalhatoMezok. A „404” és a halőrház sora a kódban. */
const nemTalalhatoMezok = () => ({
  cim: z.string(),
  szoveg: szovegOpt,
  linkek: z.array(z.object({ cim: z.string(), szoveg: szovegOpt, link: z.string() })).max(4).default([]),
});

/**
 * A vezetőség és a halőr (Egyesület). Csak a hozzájárulással megjelölt személy jelenik meg
 * (GDPR; alapérték: nem). Mappánkénti: <slug>/index.yaml, a portré mellette.
 */
export const SZEMELY_CSOPORTOK = ["vezetoseg", "halor"] as const;
const szemelyek = defineCollection({
  loader: glob({ pattern: "*/index.yaml", base: "./src/content/szemelyek" }),
  schema: ({ image }) =>
    z.object({
      pozicio: z.string(),
      nev: z.string(),
      telefon: szovegOpt,
      email: szovegOpt,
      portre: z.preprocess(nincs, image().optional()),
      csoport: z.enum(SZEMELY_CSOPORTOK),
      sorrend: z.number().int(),
      hozzajarulas: z.boolean().default(false),
    }),
});

const oldalak = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/oldalak" }),
  schema: ({ image }) =>
    z.object({
      cim: z.string(),
      leiras: z.string(),
      // A szabályzat-oldalakon „Hatályos: …”. Üresen: narancs „[dátum pontosítandó]”.
      modositva: datum.optional(),
      // Záró mondat a szabályzat végén; üresen elmarad (4c – a kódbeli Alapszabály-kivétel helyett).
      lezaras: szovegOpt,
      seo: seo(image),
    }),
});

export const collections = {
  webhely,
  fooldal: oldalSingleton("fooldal", fooldalMezok),
  arakOldal: oldalSingleton("arak-oldal", arakOldalMezok),
  tavakOldal: oldalSingleton("tavak-oldal", tavakOldalMezok),
  kapcsolatOldal: oldalSingleton("kapcsolat-oldal", kapcsolatOldalMezok),
  gyikOldal: oldalSingleton("gyik-oldal", gyikOldalMezok),
  telepitesekOldal: oldalSingleton("telepitesek-oldal", telepitesekOldalMezok),
  versenyekOldal: oldalSingleton("versenyek-oldal", versenyekOldalMezok),
  blogOldal: oldalSingleton("blog-oldal", blogOldalMezok),
  nemTalalhato: oldalSingleton("nem-talalhato", nemTalalhatoMezok),
  impresszumOldal: oldalSingleton("impresszum-oldal", impresszumMezok),
  adatvedelemOldal,
  beallitasok,
  arlista,
  foglalasok,
  szallas,
  tavak,
  telepitesek,
  versenyek,
  blog,
  gyik,
  oldalak,
  egyesuletOldal,
  szemelyek,
};
