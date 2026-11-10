import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const datum = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Dátum: ÉÉÉÉ-HH-NN");
const datumIdo = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Dátum és idő: ÉÉÉÉ-HH-NNTÓÓ:PP");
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
        ar: z.number().int().nonnegative().nullable(),
        megjegyzes: z.string().optional(),
      }),
    ),
  }),
});

const tavak = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/tavak" }),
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
  loader: glob({ pattern: "*.md", base: "./src/content/telepitesek" }),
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
  loader: glob({ pattern: "*.md", base: "./src/content/versenyek" }),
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
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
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
