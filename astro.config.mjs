// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import cloudflare from "@astrojs/cloudflare";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";
import { cmsNoindexUtvonalak } from "./src/utils/seo-sitemap.ts";
import { satteri } from "@astrojs/markdown-satteri";
import markdocTabla from "./src/utils/markdoc-tabla.mjs";
import markdownKepalairas from "./src/utils/markdown-kepalairas.mjs";

// Az első nem kapcsoló argumentum az Astro-parancs ("dev", "build", "preview",
// "check", "sync"). A háttérben indított `astro dev --background` gyerekfolyamata
// is "dev"-vel indul (astro/dist/cli/server.js: spawn(node, [astroBin, "dev", …])).
const command = process.argv.slice(2).find((arg) => !arg.startsWith("-"));
const isDev = command === "dev";

// Pages hidden in the CMS (`seo.noindex` in a page singleton) stay out of the sitemap too.
const cmsNoindex = new Set(cmsNoindexUtvonalak(new URL("./", import.meta.url)));

export default defineConfig({
  site: SITE_URL,
  // A Keystatic admin (/keystatic, /api/keystatic) kiszolgálásához – ezek az
  // egyetlen útvonalak, amik szerveroldalon futnak (prerender: false), minden
  // más oldal továbbra is build-kor előre renderelt.
  // "compile": a képek build-kor, Sharp-pal készülnek (ahogy eddig is), nem kell
  // hozzá a fizetős Cloudflare Images binding (nincs futásidejű képátalakítás).
  // `astro dev` alatt NINCS adapter: a Cloudflare-adapter dev-módja a kéréseket
  // workerd-ben futtatja, ahol a Keystatic helyi (fájlrendszeres) API-ja nem
  // tölthető be ("exports is not defined" – az injektált útvonal nincs a dev
  // pageMap-ben, az Astro nyers importra esik vissza, ami a CJS `debug`-on elhasal).
  // Adapter nélkül az Astro dev szervere Node-ban, Vite-tal szolgálja ki ezeket.
  // Build/preview/check alatt az adapter változatlanul be van kapcsolva.
  // prerenderEnvironment "node": the pages are prerendered in Node, not workerd, so the
  // share-image endpoint (src/pages/megosztas/[kulcs].jpg.ts) can crop with sharp at
  // build time (véglegesítés 3. kör). Only /keystatic runs in the Worker.
  adapter: isDev ? undefined : cloudflare({ imageService: "compile", prerenderEnvironment: "node" }),
  // Nincs Astro.session-t használó kód (a Keystatic Cloud a saját, kliensoldali
  // hitelesítését használja, nem ezt) – kikapcsolva, hogy az adapter ne várjon
  // (és ne hozzon létre) egy KV-névteret csak a session-bindinghoz.
  session: false,
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/+$/, "") || "/";
        return !isNoindexRoute(path) && !cmsNoindex.has(path);
      },
    }),
    react(),
    keystatic(),
  ],
  trailingSlash: "never",
  // Sätteri = az Astro alapértelmezett Markdown-feldolgozója (az astro függősége, nem
  // új csomag). A Keystatic szövegszerkesztője a táblázatot Markdoc-szintaxissal
  // ({% table %}) menti a .md-be – a plugin ezt alakítja Markdown-táblává. A címmel
  // (Keystatic: „Képaláírás”) feltöltött szövegközi képből figure + figcaption lesz.
  markdown: { processor: satteri({ mdastPlugins: [markdocTabla], hastPlugins: [markdownKepalairas] }) },
  fonts: [
    {
      name: "Archivo",
      cssVariable: "--font-archivo",
      provider: fontProviders.local(),
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          { weight: 400, style: "normal", src: ["./src/assets/fonts/archivo-regular.ttf"] },
          { weight: 500, style: "normal", src: ["./src/assets/fonts/archivo-medium.ttf"] },
          { weight: 600, style: "normal", src: ["./src/assets/fonts/archivo-semibold.ttf"] },
        ],
      },
    },
  ],
  vite: {
    build: { cssTarget: "safari15.4" },
    // react-dom/client nincs sehol statikusan importálva (a Keystatic admin saját
    // hidratálása hívja közvetlenül) – Vite scannere nélküle nem bundle-özi újra,
    // és a nyers CJS-fájlt szolgálja ki, ami nem ad "createRoot" named exportot.
    optimizeDeps: { include: ["react-dom/client"] },
  },
});
