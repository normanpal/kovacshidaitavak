/** Page metadata for `BaseHead` and layouts (from the CMS: src/utils/meta.ts). */
export interface SeoProps {
  /** Page title. „ · {webhely.nev}” is appended; without it the site name alone. */
  title?: string;
  /** Page and social description. Defaults to `webhely.leiras`. */
  description?: string;
  /** Share image URL (a 1200 × 630 crop, /megosztas/…). Defaults to the site's image. */
  image?: string;
  /** Open Graph type. */
  type?: "website" | "article";
  /** Hide from search. `NOINDEX_ROUTES` always applies too. */
  noindex?: boolean;
}
