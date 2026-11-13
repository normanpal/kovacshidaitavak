import { defineCollection, reference } from "astro:content";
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

const beallitasok = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/beallitasok" }),
  schema: z.object({
    telefon: z.string(),
    email: z.string(),
    cim: z.string(),
    telepules: z.string(),
    megkozelites: z.string(),
    parkolas: z.string(),
    terkepUrl: z.string().url(),
    adoszam: z.string(),
    fizetes: z.string(),
    facebook: z.string().url().optional(),
    instagram: z.string().url().optional(),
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

const arlista = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/arlista" }),
  schema: z.object({
    tetelek: z.array(
      z.object({
        csoport: z.enum(["napijegy", "ejszakai", "kiegeszito", "szallas"]),
        azonosito: z.string().optional(),
        tetel: z.string(),
        egyseg: z.string(),
        // A Keystatic a kitöltetlen integer mezőt nem null-ként írja, hanem elhagyja
        // a kulcsot – ezért .optional() is kell a .nullable() mellé.
        ar: z.number().int().nonnegative().nullable().optional(),
        megjegyzes: z.string().optional(),
      }),
    ),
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
      melyseg: z.string().optional(),
      halfajok: z.array(z.string()).optional(),
      horgaszhelyek: z.number().int().optional(),
      fotok: z.array(image()).optional(),
    }),
});

const telepitesek = defineCollection({
  // .yaml, nem .md: nincs hosszú szöveg, csak adat (Keystatic-kompatibilitás).
  // Mappánkénti: <slug>/index.yaml, a bejegyzés saját fotójával együtt.
  loader: glob({ pattern: "*/index.yaml", base: "./src/content/telepitesek" }),
  schema: ({ image }) =>
    z.object({
      datum,
      to: reference("tavak"),
      tetelek: z
        .array(
          z.object({
            halfaj: z.string(),
            kg: z.number().positive(),
            atlagsuly: z.number().positive().optional(),
          }),
        )
        .min(1),
      megjegyzes: z.string().optional(),
      foto: image().optional(),
      fotoFelirat: z.string().optional(),
      blogbejegyzes: reference("blog").optional(),
      kovetkezo: z
        .string()
        .regex(/^\d{4}-\d{2}(-\d{2})?$/, "ÉÉÉÉ-HH vagy ÉÉÉÉ-HH-NN")
        .optional(),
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
      kategoria: z.enum([
        "verseny",
        "eredmeny",
        "felhivas",
        "egyesulet",
        "fogas",
        "galeria",
        "telepites",
      ]),
      kivonat: z.string(),
      borito: image().optional(),
      galeria: z
        .array(z.object({ kep: image(), felirat: z.string().optional() }))
        .optional(),
      regiUrl: z.string().optional(),
    }),
});

const gyik = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/gyik" }),
  schema: z.object({
    kerdes: z.string(),
    kategoria: z.enum(["jegyek", "szallas", "szabalyok", "megkozelites", "egyeb"]),
    sorrend: z.number().int(),
    kiemelt: z.boolean().default(false),
  }),
});

const oldalak = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/oldalak" }),
  schema: z.object({
    cim: z.string(),
    leiras: z.string(),
    modositva: datum,
  }),
});

export const collections = {
  beallitasok,
  arlista,
  tavak,
  telepitesek,
  versenyek,
  blog,
  gyik,
  oldalak,
};
