// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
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
  vite: { build: { cssTarget: "safari15.4" } },
});
