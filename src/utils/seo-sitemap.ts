/**
 * Routes hidden by the CMS (`seo.noindex` in a page singleton), for the sitemap filter in
 * astro.config. The config runs before the content layer, so this reads the singleton
 * files directly (JSON, or YAML: the Szállás file and the Egyesület Markdown frontmatter) instead of using astro:content.
 */
import { readFileSync } from "node:fs";
import { OLDALAK } from "./oldalak.ts";

export function cmsNoindexUtvonalak(gyoker: URL): string[] {
  return OLDALAK.filter(({ mappa, fajl }) => {
    let szoveg: string;
    try {
      szoveg = readFileSync(new URL(`src/content/${mappa}/${fajl}`, gyoker), "utf8");
    } catch {
      return false;
    }
    if (fajl.endsWith(".json")) return JSON.parse(szoveg)?.seo?.noindex === true;
    // YAML: the `noindex: true` line inside the `seo:` block.
    return /^seo:\s*\n(?:[ \t]+.*\n?)*?[ \t]+noindex:\s*true\b/m.test(szoveg);
  }).map(({ utvonal }) => utvonal);
}
