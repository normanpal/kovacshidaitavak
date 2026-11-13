// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
    // A Keystatic admin (/keystatic, /api/keystatic) kiszolgálásához – ezek az
    // egyetlen útvonalak, amik szerveroldalon futnak (prerender: false). A build
    // adapterét ehhez a 2. körben, a Cloud-telepítéssel együtt kötjük be.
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
