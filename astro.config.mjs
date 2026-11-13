// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import cloudflare from "@astrojs/cloudflare";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  // A Keystatic admin (/keystatic, /api/keystatic) kiszolgálásához – ezek az
  // egyetlen útvonalak, amik szerveroldalon futnak (prerender: false), minden
  // más oldal továbbra is build-kor előre renderelt.
  // "compile": a képek build-kor, Sharp-pal készülnek (ahogy eddig is), nem kell
  // hozzá a fizetős Cloudflare Images binding (nincs futásidejű képátalakítás).
  adapter: cloudflare({ imageService: "compile" }),
  // Nincs Astro.session-t használó kód (a Keystatic Cloud a saját, kliensoldali
  // hitelesítését használja, nem ezt) – kikapcsolva, hogy az adapter ne várjon
  // (és ne hozzon létre) egy KV-névteret csak a session-bindinghoz.
  session: false,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
    react(),
    keystatic(),
  ],
  trailingSlash: "never",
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
