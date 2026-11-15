/*
 * Keystatic admin felület (/keystatic). A séma a src/content.config.ts-t tükrözi:
 * ugyanazok a fájlok, ugyanazok a mezőnevek – a Keystatic csak szerkesztőfelület,
 * az oldal továbbra is az Astro content collectionsből épül.
 *
 * Fejlesztésben (`astro dev`): storage.kind = "local" (ez a fájl írja a helyi git
 * working copy-t). Build/éles környezetben (Cloudflare): storage.kind = "cloud" –
 * ott a Keystatic Cloud a GitHub-fiókunkon keresztül, saját, kliensoldali
 * hitelesítéssel ír a repóba; ehhez a mi szerverünknek (a /api/keystatic
 * végpontnak) nincs dolga, se titkos kulcs, se KV-kötés nem kell.
 */
import { collection, config, fields, singleton } from "@keystatic/core";

const storage = import.meta.env.PROD
  ? ({ kind: "cloud" } as const)
  : ({ kind: "local" } as const);

const honapNapMinta = { regex: /^\d{2}-\d{2}$/, message: "HH-NN" };
const oraMinta = { regex: /^\d{2}:\d{2}$/, message: "ÓÓ:PP" };

/** A tömör BCM-jel (src/assets/logo/bcm-jel-favicon.svg), a Keystatic admin márkajelzéséhez. */
function BcmJel() {
  return (
    <svg viewBox="0 0 1000 1000" width="20" height="20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M106.924,809.017 L500,145.898 L893.076,809.017 A500,500 0 1 0 106.924,809.017 Z"
      />
    </svg>
  );
}

export default config({
  storage,
  cloud: { project: "bcm-kovacshida/kovacshidaitavak" },
  ui: {
    brand: { name: "BCM Kovácshida", mark: BcmJel },
  },

  singletons: {
    beallitasok: singleton({
      label: "Általános beállítások",
      path: "src/content/beallitasok/altalanos",
      format: "json",
      schema: {
        telefon: fields.text({ label: "Telefon", validation: { isRequired: true } }),
        email: fields.text({ label: "E-mail", validation: { isRequired: true } }),
        cim: fields.text({ label: "Cím", validation: { isRequired: true } }),
        telepules: fields.text({ label: "Település", validation: { isRequired: true } }),
        megkozelites: fields.text({
          label: "Megközelítés",
          multiline: true,
          validation: { isRequired: true },
        }),
        parkolas: fields.text({ label: "Parkolás", validation: { isRequired: true } }),
        terkepUrl: fields.url({ label: "Térkép URL", validation: { isRequired: true } }),
        adoszam: fields.text({ label: "Adószám", validation: { isRequired: true } }),
        fizetes: fields.text({ label: "Fizetési módok", validation: { isRequired: true } }),
        facebook: fields.url({ label: "Facebook" }),
        instagram: fields.url({ label: "Instagram" }),
        tagfelveteliDij: fields.integer({
          label: "Új tagfelvételi díj, halasítás (Ft)",
          validation: { isRequired: true, min: 0 },
        }),
        kulsosSor: fields.text({
          label: "Külsős feltétel (Árak oldal, „Mi kell a napijegyhez?”)",
          multiline: true,
        }),
        arakFrissitve: fields.date({
          label: "Árak frissítve (Árak oldal: „Minden ár bruttó. Frissítve: …”)",
          validation: { isRequired: true },
        }),
        horgaszidoNappal: fields.text({
          label: "Horgászidő – nappal (Árak oldal)",
          multiline: true,
          validation: { isRequired: true },
        }),
        horgaszidoEjszaka: fields.text({
          label: "Horgászidő – éjszaka (Árak oldal; minden szabály és szám itt)",
          multiline: true,
          validation: { isRequired: true },
        }),
        nyitvatartas: fields.array(
          fields.object({
            nev: fields.text({ label: "Szezon neve", validation: { isRequired: true } }),
            kezdet: fields.text({
              label: "Kezdete (HH-NN)",
              validation: { isRequired: true, pattern: honapNapMinta },
            }),
            veg: fields.text({
              label: "Vége (HH-NN)",
              validation: { isRequired: true, pattern: honapNapMinta },
            }),
            nyit: fields.text({
              label: "Nyitás (ÓÓ:PP)",
              validation: { isRequired: true, pattern: oraMinta },
            }),
            zar: fields.text({
              label: "Zárás (ÓÓ:PP)",
              validation: { isRequired: true, pattern: oraMinta },
            }),
          }),
          {
            label: "Nyitvatartási szezonok",
            itemLabel: (props) => props.fields.nev.value || "Szezon",
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),

  },

  collections: {
    // Egy fájl = egy ár (BCM_arak_oldal.md). A fájlnév a névből képződik; a kód a
    // szállás ikonjainál és a nav „24 órás” áránál erre hivatkozik – átnevezéskor
    // ott is igazítani kell.
    arlista: collection({
      label: "Árlista",
      path: "src/content/arlista/*",
      slugField: "nev",
      columns: ["nev", "kategoria", "ar", "sorrend"],
      schema: {
        nev: fields.slug({
          name: {
            label: "Név (pl. „Felnőtt egésznapos pártoló jegy”)",
            validation: { isRequired: true },
          },
        }),
        kategoria: fields.select({
          label: "Kategória",
          options: [
            { label: "Napijegy – pártoló (halat vihetsz haza)", value: "napijegy-partolo" },
            { label: "Napijegy – sport (fogd meg, engedd vissza)", value: "napijegy-sport" },
            { label: "Éves területi engedély", value: "teruleti-engedely" },
            { label: "Kiegészítő díj (csónak, kézikocsi, lakókocsi)", value: "kiegeszito" },
            { label: "Szállás", value: "szallas" },
          ],
          defaultValue: "napijegy-partolo",
        }),
        ar: fields.integer({
          label: "Ár, bruttó (Ft)",
          description:
            "Engedélynél üresen marad: a végösszeg az összetevőkből számolódik. Máshol üresen: helykitöltő.",
          validation: { min: 0 },
        }),
        feltetelek: fields.array(fields.text({ label: "Feltétel" }), {
          label: "Feltételek (napijegyeknél, soronként)",
          itemLabel: (props) => props.value || "Feltétel",
        }),
        osszetevok: fields.array(
          fields.object({
            nev: fields.text({ label: "Összetevő (pl. Tagdíj)", validation: { isRequired: true } }),
            ar: fields.integer({ label: "Ár (Ft)", validation: { isRequired: true, min: 0 } }),
            megjegyzes: fields.text({ label: "Megjegyzés (pl. 70 év felett 600 Ft)" }),
          }),
          {
            label: "Összetevők (engedélyeknél – a végösszeg ezek összege)",
            itemLabel: (props) => props.fields.nev.value || "Összetevő",
          },
        ),
        idoszak: fields.select({
          label: "Időszak (kiegészítő díjaknál)",
          options: [
            { label: "—", value: "" },
            { label: "Éves", value: "eves" },
            { label: "Egyszeri", value: "egyszeri" },
            { label: "Naponta", value: "naponta" },
          ],
          defaultValue: "",
        }),
        egyseg: fields.text({ label: "Egység (szállásnál, pl. „éj”)" }),
        megjegyzes: fields.text({ label: "Megjegyzés", multiline: true }),
        sorrend: fields.integer({
          label: "Sorrend a kategórián belül",
          defaultValue: 0,
          validation: { isRequired: true },
        }),
      },
    }),

    tavak: collection({
      label: "Tavak",
      // Záró "/": mappánkénti szerkezet – a kép-mezők (fotók) a bejegyzés saját
      // mappájába kerülnek, nem egy közös gyűjteményenkénti mappába.
      path: "src/content/tavak/*/",
      slugField: "nev",
      format: { contentField: "tartalom" },
      schema: {
        nev: fields.slug({ name: { label: "Név", validation: { isRequired: true } } }),
        sorrend: fields.integer({ label: "Sorrend", validation: { isRequired: true } }),
        rovidLeiras: fields.text({
          label: "Rövid leírás (főoldal)",
          multiline: true,
          validation: { isRequired: true },
        }),
        terulet: fields.number({
          label: "Terület (ha)",
          step: 0.1,
          validation: { isRequired: true },
        }),
        keletkezes: fields.integer({ label: "Keletkezés éve", validation: { isRequired: true } }),
        melyseg: fields.text({ label: "Mélység" }),
        halfajok: fields.array(fields.text({ label: "Halfaj" }), { label: "Halfajok" }),
        horgaszhelyek: fields.integer({ label: "Horgászhelyek száma" }),
        ejszakaPartrol: fields.text({
          label: "Éjszaka partról (Árak oldal, pl. „Minden halfajra”)",
        }),
        ejszakaCsonakbol: fields.text({
          label: "Éjszaka csónakból (Árak oldal, pl. „Csak ragadozó halra”)",
        }),
        // Nincs directory: a kép a bejegyzés saját mappájába kerül.
        fotok: fields.array(fields.image({ label: "Fotó" }), {
          label: "Fotók",
        }),
        tartalom: fields.markdoc({ label: "Hosszú leírás", extension: "md" }),
      },
    }),

    // Nincs natív cím-mező (a cím a halfajból és a tóból áll össze a kódban), ezért
    // a fájlnévhez egy önálló `azonosito` mező kell – ez nincs a content.config.ts-ben,
    // a Zod séma figyelmen kívül hagyja (nem jelenik meg az oldalon, csak a fájlnév).
    // FONTOS: ez a mező szándékosan NEM "slug" nevű – az Astro content-loader a nyers
    // frontmatterben külön figyeli a "slug" kulcsot, és ha nem üres, azzal felülírná
    // a mappanévből számolt azonosítót (minden hivatkozást eltérítve).
    telepitesek: collection({
      label: "Telepítések",
      // Záró "/": mappánkénti szerkezet – a fotó a bejegyzés saját mappájába kerül.
      path: "src/content/telepitesek/*/",
      slugField: "azonosito",
      schema: {
        // Nem kötelező: a meglévő fájloknak nincs "name" értékük (csak a fájlnevükből
        // származó slugjuk), kötelezővé téve nem lehetne menteni a szerkesztésüket.
        azonosito: fields.slug({
          name: { label: "Fájlnév azonosító (nem jelenik meg az oldalon, pl. a dátum)" },
        }),
        datum: fields.date({ label: "Dátum", validation: { isRequired: true } }),
        to: fields.relationship({
          label: "Tó",
          collection: "tavak",
          validation: { isRequired: true },
        }),
        tetelek: fields.array(
          fields.object({
            halfaj: fields.text({ label: "Halfaj", validation: { isRequired: true } }),
            kg: fields.number({ label: "Mennyiség (kg)", validation: { isRequired: true } }),
            atlagsuly: fields.number({ label: "Átlagsúly (kg)" }),
          }),
          {
            label: "Tételek",
            itemLabel: (props) => props.fields.halfaj.value || "Tétel",
            validation: { length: { min: 1 } },
          },
        ),
        megjegyzes: fields.text({ label: "Megjegyzés", multiline: true }),
        // Nincs directory: a kép a bejegyzés saját mappájába kerül.
        foto: fields.image({ label: "Fotó" }),
        fotoFelirat: fields.text({ label: "Fotó felirata" }),
        blogbejegyzes: fields.relationship({
          label: "Kapcsolódó blogbejegyzés",
          collection: "blog",
        }),
        kovetkezo: fields.text({
          label: "Következő telepítés (ÉÉÉÉ-HH vagy ÉÉÉÉ-HH-NN)",
          validation: {
            pattern: { regex: /^\d{4}-\d{2}(-\d{2})?$/, message: "ÉÉÉÉ-HH vagy ÉÉÉÉ-HH-NN" },
          },
        }),
        kovetkezoMegjegyzes: fields.text({ label: "Következő telepítés megjegyzése" }),
      },
    }),

    versenyek: collection({
      label: "Versenyek",
      path: "src/content/versenyek/*",
      slugField: "nev",
      schema: {
        nev: fields.slug({ name: { label: "Verseny neve", validation: { isRequired: true } } }),
        to: fields.relationship({
          label: "Tó",
          collection: "tavak",
          validation: { isRequired: true },
        }),
        kezdes: fields.datetime({ label: "Kezdés", validation: { isRequired: true } }),
        vege: fields.datetime({ label: "Vége", validation: { isRequired: true } }),
        kiiras: fields.text({ label: "Kiírás" }),
        gyoztes: fields.text({ label: "Győztes" }),
        fogottKg: fields.number({ label: "Összes fogott súly (kg)" }),
        legnagyobbHal: fields.number({ label: "Legnagyobb hal (kg)" }),
        beszamolo: fields.relationship({
          label: "Beszámoló (blogbejegyzés)",
          collection: "blog",
        }),
      },
    }),

    blog: collection({
      label: "Blog",
      // Záró "/": mappánkénti szerkezet – a borítókép és a galéria a bejegyzés
      // saját mappájába kerül.
      path: "src/content/blog/*/",
      slugField: "cim",
      format: { contentField: "tartalom" },
      schema: {
        cim: fields.slug({ name: { label: "Cím", validation: { isRequired: true } } }),
        datum: fields.date({ label: "Dátum", validation: { isRequired: true } }),
        kategoria: fields.select({
          label: "Kategória",
          options: [
            { label: "Verseny", value: "verseny" },
            { label: "Eredmény", value: "eredmeny" },
            { label: "Felhívás", value: "felhivas" },
            { label: "Egyesület", value: "egyesulet" },
            { label: "Fogás", value: "fogas" },
            { label: "Galéria", value: "galeria" },
            { label: "Telepítés", value: "telepites" },
          ],
          defaultValue: "egyesulet",
        }),
        kivonat: fields.text({
          label: "Kivonat",
          multiline: true,
          validation: { isRequired: true },
        }),
        // Nincs directory: a borítókép/galériakép a bejegyzés saját mappájába kerül.
        borito: fields.image({ label: "Borítókép" }),
        galeria: fields.array(
          fields.object({
            kep: fields.image({ label: "Kép" }),
            felirat: fields.text({ label: "Felirat" }),
          }),
          { label: "Galéria" },
        ),
        regiUrl: fields.text({ label: "Régi URL (átirányításhoz)" }),
        tartalom: fields.markdoc({ label: "Bejegyzés szövege", extension: "md" }),
      },
    }),

    gyik: collection({
      label: "GYIK",
      path: "src/content/gyik/*",
      slugField: "kerdes",
      format: { contentField: "valasz" },
      schema: {
        kerdes: fields.slug({ name: { label: "Kérdés", validation: { isRequired: true } } }),
        kategoria: fields.select({
          label: "Kategória",
          options: [
            { label: "Jegyek", value: "jegyek" },
            { label: "Szállás", value: "szallas" },
            { label: "Szabályok", value: "szabalyok" },
            { label: "Megközelítés", value: "megkozelites" },
            { label: "Egyéb", value: "egyeb" },
          ],
          defaultValue: "egyeb",
        }),
        sorrend: fields.integer({ label: "Sorrend", validation: { isRequired: true } }),
        kiemelt: fields.checkbox({ label: "Kiemelt a főoldalon", defaultValue: false }),
        valasz: fields.markdoc({ label: "Válasz", extension: "md" }),
      },
    }),

    oldalak: collection({
      label: "Oldalak",
      path: "src/content/oldalak/*",
      slugField: "cim",
      format: { contentField: "tartalom" },
      schema: {
        cim: fields.slug({ name: { label: "Cím", validation: { isRequired: true } } }),
        leiras: fields.text({
          label: "Leírás (meta)",
          multiline: true,
          validation: { isRequired: true },
        }),
        modositva: fields.date({ label: "Utolsó módosítás", validation: { isRequired: true } }),
        tartalom: fields.markdoc({ label: "Szöveg", extension: "md" }),
      },
    }),
  },
});
