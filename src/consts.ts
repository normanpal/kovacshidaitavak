// The site name, default description and share image are in the CMS („Webhely”
// singleton, src/content/webhely/) – src/utils/meta.ts.
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://www.kovacshidaitavak.hu";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "hu-HU";
/** IANA time zone used for every date shown on the site. */
export const SITE_TIME_ZONE = "Europe/Budapest";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404", "/example-components"];
