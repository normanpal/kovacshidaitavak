/**
 * The page singletons (Keystatic „Oldalak”): collection key, content folder and route.
 * One list for the meta helpers (src/utils/meta.ts) and the sitemap filter
 * (src/utils/seo-sitemap.ts, read by astro.config). No astro: imports here.
 */
export const OLDALAK = [
  { kulcs: "fooldal", mappa: "fooldal", utvonal: "/", fajl: "index.json" },
  { kulcs: "arakOldal", mappa: "arak-oldal", utvonal: "/arak", fajl: "index.json" },
  { kulcs: "szallas", mappa: "szallas", utvonal: "/szallas", fajl: "index.yaml" },
  { kulcs: "tavakOldal", mappa: "tavak-oldal", utvonal: "/tavak", fajl: "index.json" },
  { kulcs: "kapcsolatOldal", mappa: "kapcsolat-oldal", utvonal: "/kapcsolat", fajl: "index.json" },
  { kulcs: "gyikOldal", mappa: "gyik-oldal", utvonal: "/gyik", fajl: "index.json" },
  { kulcs: "egyesuletOldal", mappa: "egyesulet-oldal", utvonal: "/egyesulet", fajl: "index.md" },
  { kulcs: "telepitesekOldal", mappa: "telepitesek-oldal", utvonal: "/telepitesek", fajl: "index.json" },
  { kulcs: "versenyekOldal", mappa: "versenyek-oldal", utvonal: "/versenyek", fajl: "index.json" },
  { kulcs: "blogOldal", mappa: "blog-oldal", utvonal: "/blog", fajl: "index.json" },
  { kulcs: "adatvedelemOldal", mappa: "adatvedelem-oldal", utvonal: "/adatvedelem", fajl: "index.md" },
  { kulcs: "impresszumOldal", mappa: "impresszum-oldal", utvonal: "/impresszum", fajl: "index.json" },
  { kulcs: "nemTalalhato", mappa: "nem-talalhato", utvonal: "/404", fajl: "index.json" },
] as const;

export type OldalKulcs = (typeof OLDALAK)[number]["kulcs"];
