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
import { collection, config, fields, singleton, type ComponentSchema } from "@keystatic/core";
import { foglalasCimke, foglalasNaptar } from "./src/keystatic/FoglalasNaptar.tsx";

const storage = import.meta.env.PROD
  ? ({ kind: "cloud" } as const)
  : ({ kind: "local" } as const);

const honapNapMinta = { regex: /^\d{2}-\d{2}$/, message: "HH-NN" };
const oraMinta = { regex: /^\d{2}:\d{2}$/, message: "ÓÓ:PP" };

/*
 * Közös „Keresők és megosztás” mezőcsoport (véglegesítés 3. kör). Minden mező
 * opcionális: üresen az oldal saját adata, végül a „Webhely” alapértelmezése kerül a
 * <title>-be, a leírásba és a megosztási képre. A `noindex` csak az oldal-singletonokban
 * van (a sitemap-szűrő a konfigurációban fut, a singletonok fájljait onnan olvassa).
 */
/**
 * A közös jelölők (src/utils/meta.ts: seoJelolok): a főoldal szövegeiben és minden
 * SEO-mezőben (cím, leírás, a Webhely alapértelmezett leírása).
 */
const SEO_JELOLOK_SUGO =
  "Jelölők: {ár} = a legolcsóbb napijegy („… Ft-tól”, az Árlistából), {alapítás éve} = Webhely → Alapítás éve, {távolság} = Elérhetőség → Távolság („Harkánytól 4 km”), {tavak száma} = a Tavak száma számjeggyel („3”). Más kapcsos zárójeles szöveg nem jelenik meg (a build figyelmeztet).";

const seoMezok = ({
  noindex = true,
  kepMappa,
}: { noindex?: boolean; kepMappa?: { directory: string; publicPath: string } } = {}) =>
  fields.object(
    {
      cim: fields.text({
        label: "Cím (title)",
        description:
          `A böngészőfülön és a Google-találatban: „Cím · BCM Kovácshida Horgásztavak”. Üresen az oldal neve. ${SEO_JELOLOK_SUGO}`,
      }),
      leiras: fields.text({
        label: "Leírás (description)",
        description:
          `A Google-találat és a megosztás szövege, kb. 150 karakter (a jelölők értékével együtt). Üresen az oldal saját leírása, végül a webhely alapértelmezése. ${SEO_JELOLOK_SUGO}`,
        multiline: true,
      }),
      kep: fields.image({
        label: "Megosztási kép",
        description:
          "Facebookon, Messengerben ez látszik. Fekvő, legalább 1200 × 630 px; a vágás 1200 × 630-ra, közép felett. Üresen a webhely alapértelmezett képe.",
        ...(kepMappa ?? {}),
      }),
      ...(noindex
        ? {
            noindex: fields.checkbox({
              label: "Rejtés a keresők elől (noindex)",
              description: "Ritkán kell: az oldal nem kerül a Google-be és a sitemapbe.",
              defaultValue: false,
            }),
          }
        : {}),
    },
    {
      label: "Keresők és megosztás (SEO)",
      description: "Minden mező opcionális.",
    },
  );

/*
 * Közös mezőcsoportok az oldal-singletonokhoz (véglegesítés 4. kör): fejléc (címke,
 * H1, bevezető) és fotósáv (kép + képaláírás; üres képnél a sáv elmarad).
 */
const fejlecMezok = ({ cimSugo }: { cimSugo?: string } = {}) =>
  fields.object(
    {
      cimke: fields.text({ label: "Címke (a cím fölött)", validation: { isRequired: true } }),
      cim: fields.text({ label: "Cím (H1)", description: cimSugo, validation: { isRequired: true } }),
      bevezeto: fields.text({ label: "Bevezető", multiline: true }),
    },
    { label: "Fejléc" },
  );

const fotosavMezo = (label: string, javaslat: string) =>
  fields.object(
    {
      kep: fields.image({
        label: "Kép",
        description: `Javasolt: ${javaslat}. Fekvő kép, a teljes szélességen; a vágás közép felett. Üresen a sáv elmarad.`,
      }),
      felirat: fields.text({ label: "Képaláírás", description: "Opcionális, a kép alatt." }),
    },
    { label },
  );

/** Egy oldal saját singletonja: src/content/<mappa>/index.json (a képek is ide kerülnek). */
const oldalSingleton = (
  label: string,
  mappa: string,
  mezok: Record<string, ComponentSchema> = {},
) =>
  singleton({
    label,
    path: `src/content/${mappa}/`,
    format: "json",
    schema: { seo: seoMezok(), ...mezok },
  });

/** A blog kategóriái a megjelenés sorrendjében (src/utils/bcm.ts: BLOG_KATEGORIAK). */
const BLOG_KATEGORIAK = [
  { label: "Verseny", value: "verseny" },
  { label: "Eredmény", value: "eredmeny" },
  { label: "Telepítés", value: "telepites" },
  { label: "Fogás", value: "fogas" },
  { label: "Felhívás", value: "felhivas" },
  { label: "Egyesület", value: "egyesulet" },
  { label: "Galéria", value: "galeria" },
  { label: "Egyéb", value: "egyeb" },
];

/** A szövegekben használható jelölők (src/utils/bcm.ts: jelolok). */
const JELOLOK_SUGO =
  "Jelölők: {ár} = a vendégház ára az Árlistából, {érkezés} és {távozás} = az időpontok (Szállás → Érkezés / Távozás). Más kapcsos zárójeles szöveg nem jelenik meg.";

const szoveg = (label: string, opt: { kotelezo?: boolean; tobbsoros?: boolean; sugo?: string } = {}) =>
  fields.text({
    label,
    description: opt.sugo,
    multiline: opt.tobbsoros,
    ...(opt.kotelezo ? { validation: { isRequired: true } } : {}),
  });

/** A főoldal szövegeiben is a közös jelölők (SEO_JELOLOK_SUGO). */
const FOOLDAL_JELOLOK_SUGO = SEO_JELOLOK_SUGO;

/** Főoldal (/): szakaszonként egy csoport, a megjelenés sorrendjében. */
const fooldalMezok = {
  hero: fields.object(
    {
      h1: szoveg("Kulcsszavas cím (H1)", {
        kotelezo: true,
        sugo: "Kis betűs sor a nagy szlogen mellett; a Google ezt olvassa címként. A nagy sor a Webhely → Szlogen.",
      }),
      bevezeto: szoveg("Bevezető", { kotelezo: true, tobbsoros: true, sugo: FOOLDAL_JELOLOK_SUGO }),
      kiemelesek: fields.array(fields.text({ label: "Sor" }), {
        label: "Kiemelések (jobb oldalt, soronként; mobilon nem látszik)",
        itemLabel: (p) => p.value || "Sor",
      }),
      video: fields.file({
        label: "Videó",
        description:
          "MP4, legfeljebb kb. 10 MB, hang nélkül, ismétlődve játszik. Videó nélkül helykitöltő látszik.",
        directory: "public/video",
        publicPath: "/video/",
      }),
      poster: fields.image({
        label: "Állókép (a videó első kockája)",
        description: "Ez látszik a videó betöltéséig, és helyette, ha a látogató kikapcsolta a mozgást. Fekvő, JPG.",
        directory: "public/video",
        publicPath: "/video/",
      }),
      felirat: szoveg("Képaláírás (a videó alatt)"),
    },
    { label: "Nyitókép (hero)" },
  ),
  gyorsInfo: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      gyikCim: szoveg("A kérdések blokk címe", { kotelezo: true }),
    },
    { label: "Gyors infó", description: "A négy cella adatai a beállításokból, telepítésekből, árakból és versenyekből jönnek." },
  ),
  tavak: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true, sugo: FOOLDAL_JELOLOK_SUGO }),
      bevezeto: szoveg("Bevezető", { tobbsoros: true, sugo: FOOLDAL_JELOLOK_SUGO }),
    },
    {
      label: "Tavaink",
      description:
        "A tények (alapítás, tavak száma, terület, távolság) és a tavak listája számolódik; a légifotó a Tavak oldalról jön majd.",
    },
  ),
  miertNalunk: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      igeretek: fields.array(
        fields.object({
          cim: szoveg("Cím (pont nélkül, a pontot a kód teszi ki)", { kotelezo: true }),
          szoveg: szoveg("Szöveg", { kotelezo: true, tobbsoros: true, sugo: FOOLDAL_JELOLOK_SUGO }),
          linkSzoveg: szoveg("Link szövege"),
          link: szoveg("Link címe (pl. /arak)"),
        }),
        { label: "Ígéretek", itemLabel: (p) => p.fields.cim.value || "Ígéret" },
      ),
      szolgaltatasokCim: szoveg("A szolgáltatások címe", { kotelezo: true }),
      szolgaltatasok: fields.array(
        fields.object({
          ikon: fields.select({
            label: "Ikon",
            options: [
              { label: "Sátor", value: "sator" },
              { label: "Áram", value: "aram" },
              { label: "Zuhany", value: "zuhany" },
              { label: "WC", value: "wc" },
              { label: "Büfé", value: "bufe" },
              { label: "Vendégház", value: "vendeghaz" },
              { label: "Halőrház", value: "halorhaz" },
              { label: "Lakókocsi", value: "lakokocsi" },
              { label: "Horgászhely", value: "horgaszhely" },
              { label: "Parkoló", value: "parkolo" },
              { label: "Elsősegély", value: "elsosegely" },
              { label: "Információ", value: "info" },
            ],
            defaultValue: "sator",
          }),
          cim: szoveg("Cím", { kotelezo: true }),
          szoveg: szoveg("Egy sor alatta"),
        }),
        { label: "Szolgáltatások (ikonnal)", itemLabel: (p) => p.fields.cim.value || "Szolgáltatás" },
      ),
    },
    { label: "Miért nálunk" },
  ),
  szallas: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      bevezeto: szoveg("Bevezető", { tobbsoros: true }),
    },
    {
      label: "Szállás",
      description: "A szállástípusok és áraik az Árlistából, a fotók: Oldalak → Szállás → Főoldali fotók.",
    },
  ),
  cta: fields.object(
    {
      cim: szoveg("Cím", { kotelezo: true }),
      bevezeto: szoveg("Bevezető", { tobbsoros: true }),
      terkepFelirat: szoveg("A térkép alatti sor"),
    },
    { label: "Mikor jössz? (zöld szakasz)", description: "A nyitvatartás, a telefon és a megközelítés a beállításokból jön." },
  ),
  blog: fields.object(
    { cimke: szoveg("Címke", { kotelezo: true }), cim: szoveg("Cím", { kotelezo: true }) },
    { label: "Blog", description: "A bejegyzések a Tartalom → Blog-ból jönnek." },
  ),
  tamogatas: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      szoveg: szoveg("Szöveg", { tobbsoros: true }),
    },
    { label: "Támogatás (1%)", description: "Az adószám: Webhely → Elérhetőség és nyitvatartás." },
  ),
};

/** Tavak (/tavak). A tavak saját adatai (terület, mélység, fotók …): Tartalom → Tavak. */
const szempontMezo = (label: string) =>
  fields.object(
    { cim: szoveg("Cím", { kotelezo: true }), magyarazat: szoveg("Magyarázat (a cím alatt, kicsiben)") },
    { label },
  );

/** Kapcsolat (/kapcsolat): a telefon, cím, nyitvatartás és térkép az Elérhetőség és nyitvatartásban. */
const kapcsolatOldalMezok = {
  fejlec: fejlecMezok(),
  elerhetosegek: fields.object(
    {
      emailSzoveg: szoveg("E-mail – egy mondat a cím alatt", { tobbsoros: true }),
      facebookSzoveg: szoveg("Facebook-link szövege", { sugo: "Pl. „Facebookon is megtalálsz”. A link: Webhely → Facebook-oldal; üresen a sor elmarad." }),
    },
    { label: "Elérhetőségek", description: "A telefon, az e-mail-cím és a cím: Elérhetőség és nyitvatartás." },
  ),
  nyitvatartas: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      szoveg: szoveg("Szöveg", { tobbsoros: true }),
      linkSzoveg: szoveg("Link szövege (pl. „Éjszakai horgászat”)"),
      link: szoveg("Link címe (pl. /arak#horgaszido)"),
    },
    { label: "Nyitvatartás", description: "A szezonok és az aktuális („Most”) jelölés: Elérhetőség és nyitvatartás → Nyitvatartási szezonok." },
  ),
  megkozelites: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      terkepFelirat: szoveg("Képaláírás a térkép alatt", { sugo: "A térkép forrása (Elérhetőség → Térkép forrása) utána kerül." }),
    },
    { label: "Megközelítés", description: "A sorok, a térképkép és a jelölő: Elérhetőség és nyitvatartás." },
  ),
  gyik: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
    },
    { label: "Gyakori kérdések", description: "A 4 kérdés ugyanaz, mint a főoldali Gyors infóban: Tartalom → GYIK, „kiemelt”, sorrend szerint." },
  ),
};

const gyikOldalMezok = {
  fejlec: fejlecMezok(),
  kerdesedMaradt: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
    },
    {
      label: "Kérdésed maradt?",
      description: "Az oldal alján. A telefon, a „Ma nyitva” és az e-mail-cím: Elérhetőség és nyitvatartás.",
    },
  ),
};

/**
 * Egyesület (/egyesulet): src/content/egyesulet-oldal/index.md – a frontmatterben a mezők,
 * a törzsben a történet (formázott szöveg). A számok, a díj, az adószám és a személyek
 * máshonnan jönnek (Beállítások, Tavak, Személyek).
 */
const egyesuletOldal = singleton({
  label: "Egyesület",
  path: "src/content/egyesulet-oldal/",
  format: { contentField: "tortenetSzoveg" },
  schema: {
    seo: seoMezok(),
    fejlec: fejlecMezok({ cimSugo: `A címben és a bevezetőben is. ${SEO_JELOLOK_SUGO}` }),
    szamok: fields.object(
      {
        alapitas: szoveg("Az alapítás éve alatt", { kotelezo: true }),
        tavak: szoveg("A tavak száma alatt (a terület számolt, pl. „tó, 28,4 ha”)", { kotelezo: true }),
        tagok: szoveg("A tagok száma alatt", { kotelezo: true }),
      },
      {
        label: "Számok – feliratok",
        description:
          "A számok: alapítás éve (Webhely), tavak és összterület (Tavak), tagok száma (Beállítások; üresen a cella elmarad). A negyedik cella számolt: 2027 előtt „50 · év 2027-ben”, utána „[eltelt évek] · éve”.",
      },
    ),
    tortenet: fields.object(
      {
        cimke: szoveg("Címke", { kotelezo: true }),
        cim: szoveg("Cím (H2)", { kotelezo: true }),
        archivKep: fields.image({ label: "Archív fotó", description: "Opcionális; kifutó kép a történet mellett." }),
        archivFelirat: szoveg("Az archív fotó képaláírása", { sugo: "Honnan, kik láthatók." }),
      },
      { label: "Történet", description: "A történet szövege lent: „Történet – szöveg”." },
    ),
    merfoldkovek: fields.object(
      {
        cimke: szoveg("Címke", { kotelezo: true }),
        lista: fields.array(
          fields.object({
            ev: fields.integer({ label: "Év", validation: { isRequired: true } }),
            szoveg: szoveg("Egy mondat", { kotelezo: true }),
          }),
          {
            label: "Mérföldkövek",
            description: "Év szerint rendezve jelenik meg. Desktopon soronként 6 hasáb, a 7. új sorba kerül.",
            itemLabel: (p) => `${p.fields.ev.value ?? "?"} – ${p.fields.szoveg.value}`,
          },
        ),
      },
      { label: "Mérföldkövek" },
    ),
    tagsag: fields.object(
      {
        cimke: szoveg("Címke", { kotelezo: true }),
        cim: szoveg("Cím", { kotelezo: true }),
        bevezeto: szoveg("Bevezető", { tobbsoros: true }),
        dijCimke: szoveg("A díj felirata", { kotelezo: true, sugo: "Az összeg: Beállítások → Új tagfelvételi díj." }),
      },
      { label: "Tagság (erdőzöld szakasz)" },
    ),
    vezetoseg: fields.object(
      { cimke: szoveg("Címke", { kotelezo: true }), cim: szoveg("Cím (H2)", { kotelezo: true }) },
      { label: "Vezetőség", description: "A személyek: Tartalom → Személyek (csoport: vezetőség)." },
    ),
    halor: fields.object(
      {
        cimke: szoveg("Címke", { kotelezo: true }),
        cim: szoveg("Cím (H2)", { kotelezo: true }),
        szoveg: szoveg("Mondat az adatok alatt", { tobbsoros: true }),
        gomb: szoveg("Gomb felirata", {
          kotelezo: true,
          sugo: "A gomb a halőr saját számát hívja; ha az üres, a halőrházét.",
        }),
      },
      { label: "Halőr", description: "A személy: Tartalom → Személyek (csoport: halőr)." },
    ),
    dokumentumok: fields.object(
      {
        cimke: szoveg("Címke", { kotelezo: true }),
        egySzazalek: szoveg("Az adó 1%-a sor címe", { kotelezo: true, sugo: "Az adószám: Beállítások." }),
        impresszumLeiras: szoveg("Az Impresszum sor leírása"),
      },
      {
        label: "Dokumentumok és adatok",
        description: "A szabályzatok címe és leírása: Tartalom → Szabályzatok.",
      },
    ),
    tortenetSzoveg: fields.markdoc({ label: "Történet – szöveg", extension: "md" }),
  },
});

const HELYKITOLTO_SUGO = "A „[…]” szögletes zárójeles szöveg narancsszínnel látszik (pontosítandó).";

/**
 * Adatvédelem (/adatvedelem): src/content/adatvedelem-oldal/index.md – a frontmatterben a
 * fejléc és a dátumok, a törzsben a tájékoztató (formázott szöveg).
 */
const adatvedelemOldal = singleton({
  label: "Adatvédelem",
  path: "src/content/adatvedelem-oldal/",
  format: { contentField: "szoveg" },
  schema: {
    seo: seoMezok(),
    fejlec: fejlecMezok(),
    hatalyos: fields.date({
      label: "Hatályos",
      description: "A tájékoztató hatálybalépése. Üresen az oldalon narancs „[dátum]” áll.",
    }),
    modositva: fields.date({
      label: "Módosítva",
      description: "Az utolsó módosítás napja. Üresen az oldalon narancs „[dátum]” áll.",
    }),
    szoveg: fields.markdoc({
      label: "Szöveg",
      description: `Címsor 2 = szakasz („Ki kezeli az adatokat?”). ${HELYKITOLTO_SUGO}`,
      extension: "md",
    }),
  },
});

/** Az Impresszum értékeiben használható jelölők (Beállítások → Elérhetőség). */
const IMPRESSZUM_JELOLOK_SUGO =
  "Jelölők: {adószám}, {telefon} (a halőrház), {e-mail}, {cím} – a Beállításokból, így csak ott kell átírni.";

/** Impresszum (/impresszum): blokkok, mindegyikben adatsorok vagy egy rövid szöveg. */
const impresszumMezok = {
  fejlec: fejlecMezok(),
  modositva: fields.date({
    label: "Módosítva",
    description: "Az utolsó módosítás napja. Üresen az oldalon narancs „[dátum]” áll.",
  }),
  blokkok: fields.array(
    fields.object({
      cim: szoveg("Blokk címe", { kotelezo: true }),
      sorok: fields.array(
        fields.object({
          cimke: szoveg("Címke", { kotelezo: true }),
          ertek: szoveg("Érték", { kotelezo: true, sugo: `${IMPRESSZUM_JELOLOK_SUGO} ${HELYKITOLTO_SUGO}` }),
        }),
        { label: "Adatsorok", itemLabel: (p) => p.fields.cimke.value || "Sor" },
      ),
      szoveg: szoveg("Szöveg", {
        tobbsoros: true,
        sugo: `Adatsorok helyett vagy alattuk, egy rövid bekezdés. ${IMPRESSZUM_JELOLOK_SUGO} ${HELYKITOLTO_SUGO}`,
      }),
    }),
    {
      label: "Blokkok",
      description: `Blokkonként cím, adatsorok (címke + érték) és/vagy egy rövid szöveg. ${IMPRESSZUM_JELOLOK_SUGO} Más kapcsos zárójeles szöveg nem jelenik meg (a build figyelmeztet). ${HELYKITOLTO_SUGO}`,
      itemLabel: (p) => p.fields.cim.value || "Blokk",
    },
  ),
};

/** 404: a „404” szám és a halőrház sora a kódban (a telefonszám a Beállításokból). */
const nemTalalhatoMezok = {
  cim: szoveg("Cím (H1)", { kotelezo: true }),
  szoveg: szoveg("Szöveg", { tobbsoros: true, sugo: "A régi weboldalról érkezőknek, a linkek fölött." }),
  linkek: fields.array(
    fields.object({
      cim: szoveg("Link szövege", { kotelezo: true }),
      szoveg: szoveg("Egy mondat alatta"),
      link: szoveg("Cél (pl. /arak)", { kotelezo: true }),
    }),
    { label: "Linkek (legfeljebb 4)", itemLabel: (p) => p.fields.cim.value || "Link", validation: { length: { max: 4 } } },
  ),
};

/** A GYIK-válaszok jelölői (src/utils/meta.ts: gyikJelolok). */
const GYIK_JELOLOK_SUGO =
  "Jelölők a válaszban: {ár} = a legolcsóbb napijegy, {fizetés} = Elérhetőség → Fizetés, {telefon}, {távolság}, {megközelítés} = Elérhetőség → Megközelítés mondata, a megközelítés-sorok a címkéjükkel kisbetűvel (pl. {parkolás}, {pécs felől}), {éjszaka} = tavanként az éjszakai horgászat (Tavak), {sátrazás}, {áram}, {foglalás} = a Szállás oldal Sátrazás / Lakókocsi és áram bevezetője és a Foglalás címe, továbbá {alapítás éve}, {tavak száma}. Más kapcsos zárójeles szöveg nem jelenik meg (a build figyelmeztet). A „[Helykitöltő …]” narancsszínnel látszik.";

const tavakOldalMezok = {
  fejlec: fejlecMezok(),
  legifoto: fields.object(
    {
      kep: fields.image({
        label: "Légifotó",
        description:
          "Drónfelvétel felülről, a három tóval. Fekvő, legalább 2400 px széles. Ugyanez a kép a főoldali Tavaink-ban és a menü „Tavak” előnézetében. A tavak jelölőinek helye: Tartalom → Tavak → Jelölő a légifotón. Üresen a fotó mindhárom helyen elmarad.",
      }),
      felirat: szoveg("Képaláírás", { sugo: "Jelölő: {távolság} („Harkánytól 4 km”, Elérhetőség → Távolság)." }),
    },
    { label: "Légifotó" },
  ),
  egyPillantasra: fields.object(
    {
      cimke: szoveg("Címke (az ugrólink szövege is)", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      terulet: szempontMezo("Szempont: terület"),
      melyseg: szempontMezo("Szempont: mélység"),
      keletkezes: szempontMezo("Szempont: keletkezés"),
      ejszaka: szempontMezo("Szempont: éjszakai horgászat"),
    },
    { label: "Egy pillantásra (összevetés)", description: "A sávok és az idővonal a tavak adataiból számolódnak." },
  ),
  indulasElott: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      linkek: fields.array(
        fields.object({
          cim: szoveg("Link szövege", { kotelezo: true }),
          szoveg: szoveg("Egy mondat alatta"),
          link: szoveg("Link címe (pl. /arak)", { kotelezo: true }),
        }),
        { label: "Linkek", itemLabel: (p) => p.fields.cim.value || "Link" },
      ),
    },
    { label: "Indulás előtt (az oldal alján)" },
  ),
};

/** Telepítések (/telepitesek). */
const telepitesekOldalMezok = {
  fejlec: fejlecMezok(),
  fotosav: fotosavMezo("Fotósáv – a legutóbbi telepítés alatt", "telepítés a parton: halak a hálóból a vízbe"),
  archivum: fields.object(
    { cimke: szoveg("Címke", { kotelezo: true }), cim: szoveg("Cím", { kotelezo: true }) },
    { label: "Archívum (korábbi telepítések)" },
  ),
};

/** Versenyek (/versenyek). */
const versenyekOldalMezok = {
  fejlec: fejlecMezok(),
  naptar: fields.object(
    { utanaCim: szoveg("A további versenyek címe", { kotelezo: true }) },
    { label: "Versenynaptár", description: "A versenyek: Tartalom → Versenyek." },
  ),
  uresAllapot: szoveg("Ha még nincs kiírt verseny", {
    kotelezo: true,
    sugo: "A főoldali Gyors infó „Következő verseny” cellájában is ez látszik.",
  }),
  szezonVege: fields.object(
    {
      cim: szoveg("Cím", { kotelezo: true }),
      kovetkezoCimke: szoveg("A következő év címkéje", { kotelezo: true }),
      koszonet: szoveg("Kiemelt mondat", { kotelezo: true }),
      szoveg: szoveg("Szöveg", {
        tobbsoros: true,
        sugo: "Jelölő: {következő szezon} = a következő év, raggal („2027-es”). Más kapcsos zárójeles szöveg nem jelenik meg.",
      }),
      szamokCimke: szoveg("Az összesítő címkéje", { kotelezo: true }),
    },
    { label: "Szezon vége", description: "Az utolsó verseny után, a következő szezon kiírásáig látszik." },
  ),
  fotosav: fotosavMezo("Fotósáv – a naptár alatt", "verseny: sátrak, botállványok, hajnal"),
  nevezes: fields.object(
    {
      cim: szoveg("Cím", { kotelezo: true }),
      pontok: fields.array(fields.text({ label: "Pont", validation: { isRequired: true } }), {
        label: "Pontok (a telefonszám alatt)",
        itemLabel: (p) => p.value || "Pont",
      }),
    },
    { label: "Nevezés" },
  ),
  eredmenyek: fields.object(
    { cimke: szoveg("Címke", { kotelezo: true }), cim: szoveg("Cím", { kotelezo: true }) },
    { label: "Eredmények (archívum)" },
  ),
};

/** Blog (lista): fejléc + kategóriánként rögzített csoport (Norman, 4c). */
const blogOldalMezok = {
  fejlec: fejlecMezok(),
  kategoriak: fields.object(
    Object.fromEntries(
      BLOG_KATEGORIAK.map((k) => [
        k.value,
        fields.object(
          {
            leiras: szoveg("Leírás", {
              kotelezo: true,
              tobbsoros: true,
              sugo: "A kategória oldalán a cím alatt, és a Google-találatban.",
            }),
            galeriaCim: szoveg("Galéria címe a bejegyzésben", { kotelezo: true }),
          },
          { label: k.label },
        ),
      ]),
    ),
    { label: "Kategóriák", description: "Új kategória a kódban kerül fel (a lista egy sora); itt a szövegei." },
  ),
};

/** Jegyek és árak (/arak). */
const arakOldalMezok = {
  fejlec: fejlecMezok({
    cimSugo: "Az {ár} helyére a legolcsóbb napijegy ára kerül („2 500 Ft-tól”), az árlistából számolva.",
  }),
  feltetelek: fields.object(
    {
      cim: szoveg("Cím", { kotelezo: true }),
      lista: fields.array(fields.text({ label: "Feltétel", validation: { isRequired: true } }), {
        label: "Feltételek",
        itemLabel: (p) => p.value || "Feltétel",
      }),
      kulsosSor: szoveg("Külsős feltétel (a lista alatt)", { tobbsoros: true }),
    },
    { label: "Mi kell a napijegyhez?" },
  ),
  fotosavFejlec: fotosavMezo("Fotósáv 1 – a fejléc alatt (a menü előnézete is)", "a halőrház vagy a part, napijegyváltás közben"),
  napijegyek: fields.object(
    {
      cim: szoveg("Cím (01)", { kotelezo: true }),
      partoloCim: szoveg("Pártoló jegyek – alcím", { kotelezo: true }),
      sportCim: szoveg("Sportjegyek – alcím", { kotelezo: true }),
    },
    { label: "01 Napijegyek" },
  ),
  fotosavNapijegyek: fotosavMezo("Fotósáv 2 – a napijegyek alatt", "a part és a víz, horgászok"),
  engedelyek: fields.object(
    {
      cim: szoveg("Cím (02)", { kotelezo: true }),
      bevezeto: szoveg("Bevezető", { tobbsoros: true }),
      megjegyzes: szoveg("Megjegyzés (a táblázat alatt)", { tobbsoros: true }),
    },
    { label: "02 Éves területi engedélyek" },
  ),
  dijak: fields.object({ cim: szoveg("Cím (03)", { kotelezo: true }) }, { label: "03 Kiegészítő díjak" }),
  fotosavHorgaszido: fotosavMezo("Fotósáv 3 – a horgászidő fölött", "éjszakai horgászat a parton, szürkületben – sátor, fejlámpa"),
  horgaszido: fields.object(
    {
      cim: szoveg("Cím (04)", { kotelezo: true }),
      tablaCim: szoveg("A táblázat címe", { kotelezo: true }),
      megjegyzes: szoveg("Megjegyzés (a táblázat alatt)", { tobbsoros: true }),
    },
    { label: "04 Horgászidő", description: "A nappali és az éjszakai szöveg: Elérhetőség és nyitvatartás." },
  ),
  tagsag: fields.object(
    {
      cim: szoveg("Cím (05)", { kotelezo: true }),
      szoveg: szoveg("Szöveg", { tobbsoros: true }),
      dijCimke: szoveg("A díj címkéje", { kotelezo: true }),
    },
    { label: "05 Tagság", description: "A díj összege: Elérhetőség és nyitvatartás." },
  ),
  nyitvatartas: fields.object(
    {
      cim: szoveg("Cím (06)", { kotelezo: true }),
      bevezeto: szoveg("Bevezető", { tobbsoros: true }),
      megjegyzes: szoveg("Megjegyzés (a táblázat alatt)", { tobbsoros: true }),
    },
    { label: "06 Halőrház nyitvatartás", description: "A szezonok: Elérhetőség és nyitvatartás." },
  ),
  szallasUtalas: fields.object(
    {
      cimke: szoveg("Címke", { kotelezo: true }),
      cim: szoveg("Cím", { kotelezo: true }),
      szoveg: szoveg("Szöveg", { tobbsoros: true }),
    },
    { label: "07 Utalás a szállásra" },
  ),
};

// Általános: a pontos időpontok a „Szállás” singletonban vannak (erkezesIdo / tavozasIdo),
// a konfiguráció a tartalmat nem olvassa (Norman, 4b).
const FOGLALAS_LEIRAS =
  "Érkezés napján délutántól, távozás napján délelőttig foglalt; a pontos időpontok: Oldalak → Szállás → Érkezés / Távozás. A két dátum közti éjszakák foglaltak.";

/** A változat (dátumpáros űrlap), tartaléknak – lásd a foglaltsagVendeghaz singletont. */
export const foglalasokUrlap = fields.array(
  fields.object({
    erkezes: fields.date({ label: "Érkezés", validation: { isRequired: true } }),
    tavozas: fields.date({ label: "Távozás", validation: { isRequired: true } }),
  }),
  {
    label: "Foglalások",
    description: `Nevet, telefonszámot ide ne írj – a naptár nyilvános. ${FOGLALAS_LEIRAS}`,
    itemLabel: (props) => foglalasCimke(props.fields.erkezes.value, props.fields.tavozas.value),
  },
);

/** A BCM-jel (01_logo/Vector.svg, sugarak + hal), a Keystatic admin márkajelzéséhez.
 *  currentColor: a Keystatic sötét témájában is látszik. */
function BcmJel() {
  return (
    <svg viewBox="0 0 197 160" width="24" height="19.5" fill="currentColor" aria-hidden="true">
      <path d="M21.0334 159.315L26.3838 150.288L15.2655 151.16C17.0476 153.974 18.9735 156.695 21.0314 159.315H21.0334ZM175.844 159.315C181.087 152.645 185.446 145.327 188.814 137.541L164.088 139.48L175.844 159.315ZM12.4554 146.434L29.9934 144.199L36.4544 133.299L8.73945 139.063C9.87372 141.572 11.1143 144.029 12.4554 146.434ZM157.273 127.984L193.705 123.343C195.702 115.696 196.771 107.837 196.89 99.9344L146.818 110.348L157.273 127.984ZM6.84308 134.583L40.9265 125.755L49.1756 111.836L4.29489 127.299C5.04911 129.758 5.89785 132.188 6.84308 134.583ZM140.641 99.9265L196.053 85.5728C195.042 77.9164 193.134 70.4058 190.368 63.1944L130.993 83.6488L140.641 99.9245V99.9265ZM3.00505 122.693L55.0754 101.884L66.3907 82.7962L1.35877 114.895C1.80185 117.516 2.35126 120.117 3.00505 122.693ZM125.192 73.8637L184.289 50.2487C180.466 43.4411 175.846 37.112 170.528 31.3953L115.978 58.3206L125.192 73.8637ZM0.626215 109.747L74.8446 68.533L91.9788 39.6286L0 100.578C0.0649846 103.642 0.275692 106.703 0.626215 109.747ZM110.346 48.819L159.724 21.3995C153.295 16.2854 146.249 11.9964 138.754 8.63295L101.254 33.4827L110.346 48.821V48.819ZM0.0728615 94.1409L123.719 3.30027C114.664 0.895838 105.314 -0.204962 95.9488 0.0313452L1.4336 81.591C0.710892 85.7401 0.257969 89.9326 0.0728615 94.1409ZM3.75926 71.4337L76.1876 2.54802C56.509 7.1127 38.7111 17.6205 25.2081 32.6457C15.2025 43.7778 7.86905 57.0425 3.75926 71.4357V71.4337Z" />
      <path d="M132.897 126.405C134.882 116.884 132.819 107.463 127.878 99.9285C124.497 94.7731 119.771 90.4979 114.072 87.6799C113.436 87.3648 112.788 87.0675 112.128 86.7898H112.124C111.516 86.5338 110.901 86.2955 110.273 86.073L110.267 86.0691C106.941 84.3125 105.031 80.5099 105.836 76.6463C105.87 76.4887 105.905 76.3351 105.947 76.1815C103.838 76.1658 101.841 76.9259 100.291 78.2414C99.3477 79.0389 98.5699 80.0432 98.0362 81.2011C97.7645 81.7879 97.5557 82.4142 97.4179 83.0719C97.3509 83.3948 97.3017 83.7158 97.2721 84.0388C96.6755 84.0565 96.0788 84.0939 95.488 84.1432C81.3824 85.3227 69.0098 94.9975 64.772 108.967C64.6656 109.312 64.5672 109.662 64.4707 110.015C64.6262 110.033 64.7779 110.056 64.9334 110.084C65.022 110.1 65.1107 110.115 65.1993 110.133C66.2607 110.354 67.2355 110.761 68.096 111.311C68.9585 111.862 69.7088 112.559 70.3153 113.359L89.5665 117.374C91.7701 118.156 93.5011 119.776 94.466 121.789C95.2596 123.441 95.5353 125.361 95.1316 127.295C95.0981 127.452 95.0627 127.606 95.0213 127.76C98.7668 127.785 102.164 125.367 103.32 121.74C103.41 121.458 103.487 121.167 103.548 120.867C103.587 120.682 103.621 120.495 103.647 120.31L110.312 121.698C114.377 124.686 116.555 129.871 115.458 135.13C115.411 135.355 115.36 135.577 115.3 135.794C115.003 136.936 114.564 138.004 114.005 138.986C113.906 139.158 113.806 139.329 113.701 139.496C113.225 140.256 112.675 140.957 112.063 141.595C111.797 141.873 111.52 142.139 111.232 142.395H111.23C110.338 143.183 109.34 143.846 108.27 144.368C108.268 144.368 108.264 144.37 108.262 144.372L108.251 144.378C106.151 145.398 103.773 145.875 101.331 145.666C101.508 146.022 101.709 146.371 101.935 146.702C102.995 148.253 104.708 149.701 106.642 150.305C107.894 150.697 109.168 150.79 110.387 150.624C110.33 151.286 110.354 151.942 110.446 152.582C110.905 155.713 112.928 158.243 116.114 159.313C116.173 158.202 116.317 157.083 116.551 155.961C117.569 151.077 120.674 146.922 123.587 143.844C128.144 139.201 131.466 133.246 132.892 126.405H132.897Z" />
    </svg>
  );
}

// Tizedes számmezők (36.): magyar felületen a tizedesjel a vessző; a ponttal beírt tizedest a
// Keystatic csendben eldobja (28.4 → 284). A mezők tág min/max határt kapnak, hogy a tízszeres
// érték hibát adjon és ne mentődjön; a hibaüzenet a Keystatic-ben angol, ezért a súgó mondja ki.
function tizedes(pelda: string) {
  return `Tizedesvesszővel, pl. ${pelda}. Ha piros hibát látsz, tizedesvesszőt használj.`;
}

export default config({
  // Az admin felülete magyarul (36.). Csak a Keystatic saját fordításait kapcsolja be (gombok,
  // párbeszédablakok, mezők); ami a Keystatic-ben nincs lefordítva, angol marad – a lista az
  // állapotdoksiban. A mentett fájlok formátumát nem érinti.
  locale: "hu-HU",
  storage,
  cloud: { project: "bcm-kovacshida/kovacshidaitavak" },
  ui: {
    brand: { name: "BCM Kovácshida", mark: BcmJel },
    // A titkár szemével: Webhely → Oldalak → Tartalom → Árak és szállás.
    navigation: {
      Webhely: ["webhely", "beallitasok"],
      Oldalak: [
        "fooldal",
        "arakOldal",
        "szallas",
        "tavakOldal",
        "telepitesekOldal",
        "versenyekOldal",
        "blogOldal",
        "kapcsolatOldal",
        "gyikOldal",
        "egyesuletOldal",
        "adatvedelemOldal",
        "impresszumOldal",
        "nemTalalhato",
      ],
      Tartalom: ["blog", "telepitesek", "versenyek", "tavak", "gyik", "oldalak", "szemelyek"],
      "Árak és szállás": ["arlista", "foglaltsagVendeghaz"],
    },
  },

  singletons: {
    webhely: singleton({
      label: "Webhely",
      path: "src/content/webhely/",
      format: "json",
      schema: {
        nev: fields.text({
          label: "Webhely neve",
          description: "Minden oldal címének utótagja („Jegyek és árak · …”), és a megosztásnál a webhely neve.",
          validation: { isRequired: true },
        }),
        egyesuletNeve: fields.text({
          label: "Az egyesület neve",
          description: "Lábléc (©), szabályzatok nyomtatása, Impresszum.",
          validation: { isRequired: true },
        }),
        alapitasEve: fields.integer({
          label: "Alapítás éve",
          description: "Lábléc (© 1977–), Tavaink, Egyesület („50 év” számolva).",
          validation: { isRequired: true },
        }),
        szlogen: fields.text({
          label: "Szlogen",
          description: "A főoldal nagy sora (nem H1, az a Főoldal → Nyitókép) és a lábléc. Az utolsó két szó nem válik el.",
          validation: { isRequired: true },
        }),
        leiras: fields.text({
          label: "Alapértelmezett leírás (description)",
          description: `Ahol az oldalnak nincs saját leírása. Kb. 150 karakter (a jelölők értékével együtt). ${SEO_JELOLOK_SUGO}`,
          multiline: true,
          validation: { isRequired: true },
        }),
        megosztasiKep: fields.image({
          label: "Alapértelmezett megosztási kép",
          description:
            "Ahol az oldalnak nincs saját képe. Fekvő, legalább 1200 × 630 px; a vágás 1200 × 630-ra, közép felett.",
          validation: { isRequired: true },
        }),
        facebook: fields.url({ label: "Facebook-oldal" }),
        instagram: fields.url({ label: "Instagram" }),
        labjegyzet: fields.text({
          label: "Lábjegyzet (lábléc alja)",
          description: "Üresen elmarad.",
          multiline: true,
        }),
      },
    }),

    beallitasok: singleton({
      label: "Elérhetőség és nyitvatartás",
      path: "src/content/beallitasok/altalanos",
      format: "json",
      schema: {
        telefon: fields.text({ label: "Telefon", validation: { isRequired: true } }),
        email: fields.text({ label: "E-mail", validation: { isRequired: true } }),
        cim: fields.text({ label: "Cím", validation: { isRequired: true } }),
        telepules: fields.text({ label: "Település", validation: { isRequired: true } }),
        tavolsag: fields.object(
          {
            km: fields.number({
              label: "Km",
              description: tizedes("4,5"),
              validation: { isRequired: true, min: 0.1, max: 30 },
            }),
            honnan: fields.text({ label: "Honnan (ragozva: „Harkánytól”)", validation: { isRequired: true } }),
          },
          {
            label: "Távolság",
            description:
              "Egy helyen: „Harkánytól 4 km”. A szövegekben a {távolság} jelölő; a főoldal Tavaink-tényei és az „Útvonal” sor is innen.",
          },
        ),
        megkozelites: fields.text({
          label: "Megközelítés",
          description:
            "Egy rövid mondat (főoldal, Kapcsolat → Cím). Jelölő: {távolság} („Harkánytól 4 km”, a fenti mezőből). Menetidő, parkolás: a lenti sorokban.",
          multiline: true,
          validation: { isRequired: true },
        }),
        megkozelitesSorok: fields.array(
          fields.object({
            cimke: fields.text({ label: "Címke (pl. „Pécs felől”)", validation: { isRequired: true } }),
            ertek: fields.text({ label: "Érték (pl. „kb. 40 perc”)", validation: { isRequired: true } }),
          }),
          {
            label: "Megközelítés – sorok (Kapcsolat)",
            description:
              "Az első sor („Harkánytól · 4 km”) magától jön a Távolság mezőből – ide csak a többit írd (menetidő, parkolás).",
            itemLabel: (p) => [p.fields.cimke.value, p.fields.ertek.value].filter(Boolean).join(" · ") || "Sor",
          },
        ),
        terkepUrl: fields.url({
          label: "Térkép URL (útvonaltervezés)",
          description: "A Google Térkép útvonaltervező linkje; a térképkép és az „Útvonaltervezés →” linkek ide visznek.",
          validation: { isRequired: true },
        }),
        terkepKep: fields.image({
          label: "Térképkép (Kapcsolat, főoldal)",
          description:
            "Statikus térkép a három tóval, a parkolóval és a halőrházzal; fekvő, legalább 2000 px széles. Google Térkép-képernyőkép NEM tehető ki (licenc): OpenStreetMap-alapú képet (pl. openstreetmap.org → Megosztás → Kép) vagy saját rajzot használj, és a forrást írd a lenti mezőbe. Üresen a térkép mindkét helyen elmarad.",
          directory: "src/content/beallitasok/kepek",
          publicPath: "./kepek/",
        }),
        terkepForras: fields.text({
          label: "Térkép forrása (a képaláírásba kerül)",
          description: "OpenStreetMap-alapú képnél kötelező: „© OpenStreetMap-közreműködők”. Saját rajznál üresen hagyható.",
        }),
        terkepJelolo: fields.object(
          {
            x: fields.number({
              label: "Vízszintesen (%)",
              description: `${tizedes("46,5")} 0 = bal szél, 100 = jobb szél; a jelölő bal felső sarka.`,
              validation: { min: 0, max: 100 },
            }),
            y: fields.number({
              label: "Függőlegesen (%)",
              description: `${tizedes("45,5")} 0 = felső szél, 100 = alsó szél.`,
              validation: { min: 0, max: 100 },
            }),
            felirat: fields.text({ label: "Felirat (pl. „BCM · halőrház”)" }),
          },
          {
            label: "Jelölő a térképen (halőrház)",
            description: "A kód rajzolja a képre. Hely nélkül (üres %) a jelölő elmarad.",
          },
        ),
        adoszam: fields.text({ label: "Adószám", validation: { isRequired: true } }),
        fizetes: fields.text({ label: "Fizetési módok", validation: { isRequired: true } }),
        koordinata: fields.object(
          {
            szelesseg: fields.number({
              label: "Szélesség (pl. 45,8312)",
              description: tizedes("45,8312"),
              validation: { min: 45, max: 49 },
            }),
            hosszusag: fields.number({
              label: "Hosszúság (pl. 18,1856)",
              description: tizedes("18,1856"),
              validation: { min: 16, max: 23 },
            }),
          },
          {
            label: "Koordináta (halőrház)",
            description:
              "A Google-nak (térképes találat). Üresen kimarad. Google Térképen: jobb klikk a helyre → az első sor; a számokban a pontot vesszőre cseréld.",
          },
        ),
        tagfelveteliDij: fields.integer({
          label: "Új tagfelvételi díj, halasítás (Ft)",
          validation: { isRequired: true, min: 0 },
        }),
        tagokSzama: fields.integer({
          label: "Tagok száma (Egyesület oldal)",
          description: "Opcionális; üresen a cella elmarad.",
          validation: { min: 1 },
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

    // D változat: kattintós naptármező (src/keystatic/FoglalasNaptar.tsx). A fájl
    // formátuma ugyanaz, mint az A változaté. Tartalék: az alábbi `foglalasok:` sort
    // cseréld erre: `foglalasok: foglalasokUrlap,` – adatvesztés nélkül.
    foglaltsagVendeghaz: singleton({
      label: "Foglaltság – vendégház",
      path: "src/content/foglalasok/vendeghaz",
      format: "yaml",
      schema: {
        frissitve: fields.date({
          label: "Frissítve",
          description: "Mentés előtt állítsd a mai napra – az oldalon ez a dátum jelenik meg.",
          validation: { isRequired: true },
        }),
        foglalasok: foglalasNaptar({ label: "Foglalt napok", description: FOGLALAS_LEIRAS, szallas: "vendeghaz" }),
      },
    }),

    // A Szállás oldal szövegei és fotói. Az árak az Árlistában vannak (Szállás és
    // kiegészítő díjak); a szakaszcímek az oldal kódjában.
    // Záró "/": mappás singleton (index.yaml), a fotók a mellé kerülnek.
    szallas: singleton({
      label: "Szállás",
      path: "src/content/szallas/",
      format: "yaml",
      schema: {
        seo: seoMezok(),
        fejlec: fejlecMezok(),
        fotosavVendeghaz: fotosavMezo(
          "Fotósáv 1 – a fejléc alatt",
          "a vendégház a Szödönyi-tó partján, előtte a saját horgászhely, alkonyat",
        ),
        vendeghaz: fields.object(
          {
            cim: szoveg("Cím", { kotelezo: true }),
            bevezeto: fields.text({ label: "Bevezető", multiline: true, validation: { isRequired: true } }),
            jellemzok: fields.array(
              fields.object({
                ikon: fields.select({
                  label: "Ikon",
                  options: [
                    { label: "Vendégház", value: "vendeghaz" },
                    { label: "Horgászhely", value: "horgaszhely" },
                    { label: "Ágy", value: "agy" },
                    { label: "Áram", value: "aram" },
                    { label: "Sátor", value: "sator" },
                    { label: "Lakókocsi", value: "lakokocsi" },
                  ],
                  defaultValue: "vendeghaz",
                }),
                cim: fields.text({ label: "Cím", validation: { isRequired: true } }),
                szoveg: fields.text({ label: "Szöveg", multiline: true, validation: { isRequired: true } }),
              }),
              { label: "Jellemzők (ikonnal)", itemLabel: (p) => p.fields.cim.value || "Jellemző" },
            ),
            szabalyok: fields.array(
              fields.object({
                cim: fields.text({ label: "Cím", validation: { isRequired: true } }),
                szoveg: fields.text({
                  label: "Szöveg",
                  description: JELOLOK_SUGO,
                  multiline: true,
                  validation: { isRequired: true },
                }),
                kiegeszites: fields.text({ label: "Kiegészítés (kisebb betűvel)", multiline: true }),
              }),
              { label: "Szabályok (három hasáb)", itemLabel: (p) => p.fields.cim.value || "Szabály" },
            ),
            fontos: fields.text({ label: "Fontos (narancs jellel kiemelt sor)" }),
            fotok: fields.array(
              fields.object({
                // Nincs directory: a kép a singleton mappájába kerül.
                kep: fields.image({ label: "Kép", validation: { isRequired: true } }),
                felirat: fields.text({ label: "Felirat" }),
              }),
              {
                label: "Fotók (galéria)",
                description: "Az első három a galériában látszik, mind a „Mind a … fotó” nézetben. Fotó nélkül a galéria elmarad.",
                itemLabel: (p) => p.fields.felirat.value || "Fotó",
              },
            ),
          },
          { label: "Vendégház" },
        ),
        erkezesIdo: fields.text({
          label: "Érkezés (vendégház)",
          description: "Ettől az órától foglalt az érkezés napja, pl. 14:00. A naptár jelmagyarázata és a szabályok {érkezés} jelölője ezt mutatja.",
          validation: { isRequired: true, pattern: oraMinta },
        }),
        tavozasIdo: fields.text({
          label: "Távozás (vendégház)",
          description: "Eddig az óráig foglalt a távozás napja, pl. 11:00. A naptár jelmagyarázata és a szabályok {távozás} jelölője ezt mutatja.",
          validation: { isRequired: true, pattern: oraMinta },
        }),
        foglaltsag: fields.object(
          {
            cimke: szoveg("Címke", { kotelezo: true }),
            cim: szoveg("Cím", { kotelezo: true }),
            hivasSzoveg: szoveg("A hívás-gomb melletti mondat", { kotelezo: true }),
          },
          { label: "Foglaltsági naptár", description: "A foglalások: Árak és szállás → Foglaltság – vendégház." },
        ),
        fotosavSatrazas: fotosavMezo("Fotósáv 2 – a sátrazás fölött", "sátor és lakókocsi a parton, este"),
        satrazas: fields.object(
          {
            cim: szoveg("Cím", { kotelezo: true }),
            bevezeto: fields.text({ label: "Bevezető", multiline: true, validation: { isRequired: true } }),
            feltetelek: fields.array(fields.text({ label: "Feltétel" }), {
              label: "Feltételek",
              itemLabel: (p) => p.value || "Feltétel",
            }),
          },
          { label: "Sátrazás" },
        ),
        lakokocsi: fields.object(
          {
            cim: szoveg("Cím", { kotelezo: true }),
            bevezeto: fields.text({ label: "Bevezető", multiline: true, validation: { isRequired: true } }),
            feltetelek: fields.array(fields.text({ label: "Feltétel" }), {
              label: "Feltételek",
              itemLabel: (p) => p.value || "Feltétel",
            }),
          },
          { label: "Lakókocsi és áram" },
        ),
        foglalas: fields.object(
          {
            cimke: szoveg("Címke", { kotelezo: true }),
            cim: szoveg("Cím", { kotelezo: true }),
            megjegyzes: szoveg("Megjegyzés (a hívás-gomb alatt)"),
          },
          { label: "Foglalás (az oldal alján)" },
        ),
        fooldaliFotok: fields.array(
          fields.object({
            kep: fields.image({ label: "Kép", validation: { isRequired: true } }),
            felirat: fields.text({ label: "Felirat" }),
          }),
          {
            label: "Főoldali fotók (Szállás-blokk, oldalra görgethető)",
            description: "Nem a vendégház galériája. Fotó nélkül a görgető elmarad.",
            itemLabel: (p) => p.fields.felirat.value || "Fotó",
          },
        ),
      },
    }),

    // Oldalanként külön singleton (Norman, 2026. 11. 18.), a SEO-mezők mellett az oldal
    // fejlécével és szakaszszövegeivel (véglegesítés 4. kör).
    fooldal: oldalSingleton("Főoldal", "fooldal", fooldalMezok),
    arakOldal: oldalSingleton("Jegyek és árak", "arak-oldal", arakOldalMezok),
    tavakOldal: oldalSingleton("Tavak", "tavak-oldal", tavakOldalMezok),
    kapcsolatOldal: oldalSingleton("Kapcsolat", "kapcsolat-oldal", kapcsolatOldalMezok),
    gyikOldal: oldalSingleton("GYIK", "gyik-oldal", gyikOldalMezok),
    egyesuletOldal,
    telepitesekOldal: oldalSingleton("Telepítések", "telepitesek-oldal", telepitesekOldalMezok),
    versenyekOldal: oldalSingleton("Versenyek", "versenyek-oldal", versenyekOldalMezok),
    blogOldal: oldalSingleton("Blog (lista)", "blog-oldal", blogOldalMezok),
    adatvedelemOldal,
    impresszumOldal: oldalSingleton("Impresszum", "impresszum-oldal", impresszumMezok),
    nemTalalhato: oldalSingleton("404 – nem található", "nem-talalhato", nemTalalhatoMezok),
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
          description: tizedes("9,8"),
          step: 0.1,
          validation: { isRequired: true, min: 0.1, max: 30 },
        }),
        keletkezes: fields.integer({ label: "Keletkezés éve", validation: { isRequired: true } }),
        melyseg: fields.text({
          label: "Mélység – kiírás",
          description: "Ahogy az oldalon olvasható, pl. „átlag 1,8 m”. A sávokhoz az alábbi két számmező kell.",
        }),
        atlagMelyseg: fields.number({
          label: "Átlagmélység (m) – a sávokhoz",
          description: `${tizedes("1,8")} Tartománynál a közepe (3–3,5 m → 3,25). Az összevető sávhoz kell; üresen helykitöltő.`,
          step: 0.05,
          validation: { min: 0.1, max: 10 },
        }),
        maxMelyseg: fields.number({
          label: "Legmélyebb pont (m) – a sávokhoz",
          description: `${tizedes("6,5")} A sávhoz és a /tavak „legmélyebb pont” tényéhez (a tavak közül a legnagyobb).`,
          step: 0.1,
          validation: { min: 0.1, max: 15 },
        }),
        jelleg: fields.text({ label: "Jelleg", description: "Pl. „tőzegbánya-tó”." }),
        viztercod: fields.text({ label: "Víztérkód", description: "Pl. 02-050-1-1." }),
        kiemelesek: fields.array(fields.text({ label: "Kiemelés" }), {
          label: "Kiemelések (legfeljebb 3 rövid sor)",
          itemLabel: (p) => p.value || "Kiemelés",
          validation: { length: { max: 3 } },
        }),
        terkepX: fields.number({
          label: "Jelölő a légifotón – vízszintesen (%)",
          description: `${tizedes("44,5")} 0 = bal szél, 100 = jobb szél; a jelölő bal felső sarka. A légifotó: Oldalak → Tavak.`,
          validation: { min: 0, max: 100 },
        }),
        terkepY: fields.number({
          label: "Jelölő a légifotón – függőlegesen (%)",
          description: `${tizedes("62,5")} 0 = felső szél, 100 = alsó szél.`,
          validation: { min: 0, max: 100 },
        }),
        halfajok: fields.array(fields.text({ label: "Halfaj" }), { label: "Halfajok" }),
        horgaszhelyek: fields.integer({ label: "Horgászhelyek száma" }),
        ejszakaPartrol: fields.text({
          label: "Éjszaka partról (Árak oldal, pl. „Minden halfajra”)",
        }),
        ejszakaCsonakbol: fields.text({
          label: "Éjszaka csónakból (Árak oldal, pl. „Csak ragadozó halra”)",
        }),
        // Nincs directory: a kép a bejegyzés saját mappájába kerül.
        fotok: fields.array(
          fields.object({
            kep: fields.image({ label: "Fotó", validation: { isRequired: true } }),
            felirat: fields.text({ label: "Felirat" }),
          }),
          {
            label: "Fotók",
            description: "Az első nagyban, a következő 3 bélyegképként, mind a lapozóban. Fotó nélkül a fotóhely elmarad.",
            itemLabel: (p) => p.fields.felirat.value || "Fotó",
          },
        ),
        // Üresen: a tó neve, a rövid leírás és az első fotó (a /tavak megépültekor).
        seo: seoMezok({ noindex: false }),
        tartalom: fields.markdoc({ label: "Hosszú leírás", extension: "md" }),
      },
    }),

    // Nincs natív cím-mező (a cím a halfajból és a tóból áll össze a kódban), ezért
    // a fájlnévhez egy önálló `azonosito` mező kell – ez nincs a content.config.ts-ben,
    // a Zod séma figyelmen kívül hagyja (nem jelenik meg az oldalon, csak a fájlnév).
    // FONTOS: ez a mező szándékosan NEM "slug" nevű – az Astro content-loader a nyers
    // frontmatterben külön figyeli a "slug" kulcsot, és ha nem üres, azzal felülírná
    // a mappanévből számolt azonosítót (minden hivatkozást eltérítve).
    szemelyek: collection({
      label: "Személyek (vezetőség, halőr)",
      // Záró "/": mappánkénti szerkezet – a portré a személy saját mappájába kerül.
      path: "src/content/szemelyek/*/",
      slugField: "pozicio",
      columns: ["nev", "csoport", "hozzajarulas"],
      schema: {
        pozicio: fields.slug({
          name: { label: "Pozíció", description: "Pl. Elnök, Halőr.", validation: { isRequired: true } },
        }),
        nev: szoveg("Név", { kotelezo: true }),
        telefon: szoveg("Telefon"),
        email: szoveg("E-mail"),
        portre: fields.image({ label: "Portré", description: "Álló, 4:5 arányú. Üresen szürke helykitöltő." }),
        csoport: fields.select({
          label: "Csoport",
          options: [
            { label: "Vezetőség", value: "vezetoseg" },
            { label: "Halőr", value: "halor" },
          ],
          defaultValue: "vezetoseg",
        }),
        sorrend: fields.integer({ label: "Sorrend", description: "A csoporton belül, növekvő.", defaultValue: 1, validation: { isRequired: true } }),
        hozzajarulas: fields.checkbox({
          label: "Hozzájárult a megjelenéshez (GDPR)",
          description: "Csak bepipálva jelenik meg az oldalon (pozíció, név, telefon, e-mail, portré).",
          defaultValue: false,
        }),
      },
    }),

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
          description:
            "Ha minden tétel ide ment. Ha a tételek több tóba mentek, hagyd üresen, és a tételeknél add meg a tavat. Ha a tó nem ismert, maradjon üres („tavainkba”).",
          collection: "tavak",
        }),
        tetelek: fields.array(
          fields.object({
            halfaj: fields.text({ label: "Halfaj", validation: { isRequired: true } }),
            kg: fields.number({
              label: "Mennyiség (kg)",
              description: `${tizedes("1150,5")} A kg vagy a db közül legalább az egyik kell.`,
              validation: { min: 1, max: 10000 },
            }),
            db: fields.integer({ label: "Mennyiség (db)", description: "Pl. előnevelt süllőnél." }),
            atlagsuly: fields.number({
              label: "Átlagsúly (kg)",
              description: `${tizedes("2,2")} Tartománynál az alsó érték.`,
              validation: { min: 0.01, max: 10 },
            }),
            atlagsulyIg: fields.number({
              label: "Átlagsúly felső értéke (kg)",
              description: `${tizedes("2,5")} Csak tartománynál, pl. „2–2,5 kg”: ide a 2,5.`,
              validation: { min: 0.01, max: 10 },
            }),
            tavak: fields.multiRelationship({
              label: "Tó / tavak ennél a tételnél",
              description:
                "Csak ha eltér a fenti tótól. Több tó: a mennyiség közösen ennyi (ha tavanként ismert, vegyél fel tavanként külön tételt).",
              collection: "tavak",
            }),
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
            // Üresen is érvényes (nincs bejelentett következő telepítés) – minta nélkül
            // az üres mező is hibát adna, és a bejegyzés nem lenne menthető.
            pattern: { regex: /^(\d{4}-\d{2}(-\d{2})?)?$/, message: "ÉÉÉÉ-HH vagy ÉÉÉÉ-HH-NN" },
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
        fogottKg: fields.number({
          label: "Összes fogott súly (kg)",
          description: tizedes("412,5"),
          validation: { min: 0.1, max: 2000 },
        }),
        legnagyobbHal: fields.number({
          label: "Legnagyobb hal (kg)",
          description: tizedes("19,2"),
          validation: { min: 0.1, max: 50 },
        }),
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
          options: BLOG_KATEGORIAK,
          defaultValue: "egyesulet",
        }),
        kivonat: fields.text({
          label: "Kivonat",
          multiline: true,
          validation: { isRequired: true },
        }),
        // Nincs directory: a borítókép/galériakép a bejegyzés saját mappájába kerül.
        // Required here only: old, migrated posts may have none (the schema keeps it
        // optional; the lists then fall back to the first gallery photo, or no image).
        borito: fields.image({ label: "Borítókép", validation: { isRequired: true } }),
        galeria: fields.array(
          fields.object({
            kep: fields.image({ label: "Kép" }),
            felirat: fields.text({ label: "Felirat" }),
          }),
          { label: "Galéria" },
        ),
        regiUrl: fields.text({ label: "Régi URL (átirányításhoz)" }),
        // Üresen: a cím, a kivonat és a borító (ha nincs, a galéria első képe).
        seo: seoMezok({ noindex: false }),
        // Inline images go in the post's own folder; their "Képaláírás" becomes the
        // caption on the site (src/utils/markdown-kepalairas.mjs).
        tartalom: fields.markdoc({
          label: "Bejegyzés szövege",
          extension: "md",
          options: {
            image: {
              schema: {
                title: fields.text({
                  label: "Képaláírás",
                  description: "A kép alatt jelenik meg. Üresen hagyva nincs képaláírás.",
                }),
              },
            },
          },
        }),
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
            { label: "Jegyek és fizetés", value: "jegyek" },
            { label: "Éjszaka és szállás", value: "szallas" },
            { label: "Szabályok", value: "szabalyok" },
            { label: "Megközelítés", value: "megkozelites" },
            { label: "Egyéb", value: "egyeb" },
          ],
          defaultValue: "egyeb",
        }),
        sorrend: fields.integer({
          label: "Sorrend",
          description: "Kisebb előbb – a /gyik kategóriáin belül és a kiemeltek között.",
          validation: { isRequired: true },
        }),
        kiemelt: fields.checkbox({
          label: "Kiemelt",
          description: "A főoldali Gyors infóban és a Kapcsolat oldalon (az első 4, sorrend szerint).",
          defaultValue: false,
        }),
        linkSzoveg: szoveg("Link szövege a válasz alatt", { sugo: "Pl. „Jegyek és árak”. Üresen nincs link." }),
        link: szoveg("Link címe", { sugo: "Pl. /arak vagy /szallas#satrazas." }),
        valasz: fields.markdoc({ label: "Válasz", description: GYIK_JELOLOK_SUGO, extension: "md" }),
      },
    }),

    oldalak: collection({
      label: "Szabályzatok",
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
        modositva: fields.date({
          label: "Hatályos",
          description: "A szabályzat hatálybalépése. Üresen az oldalon „[dátum pontosítandó]” áll.",
        }),
        lezaras: fields.text({
          label: "Záró mondat",
          description: "Nagy betűvel a szabályzat végén (pl. „Tiszteld a vizeket.”). Üresen elmarad.",
        }),
        // Üresen: a cím és a leírás. A lapos (*.md) gyűjteményben a kép egy közös mappába kerül.
        seo: seoMezok({
          noindex: false,
          kepMappa: { directory: "src/content/oldalak/kepek", publicPath: "./kepek/" },
        }),
        tartalom: fields.markdoc({
          label: "Szöveg",
          description:
            "Címsor 2 = fejezet (a tartalomjegyzékben is), Címsor 3 = alfejezet, idézet = „Fontos” megjegyzés.",
          extension: "md",
          options: { table: true },
        }),
      },
    }),
  },
});
