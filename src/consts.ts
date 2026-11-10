/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "BCM Kovácshida Horgásztavak";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Napijegyes horgásztavak és szállás Kovácshidán. Három tó, nagy halak, rendezett part, korrekt ár – a BCM Kovácshida Horgászegyesület tavai 1977 óta.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://www.kovacshidaitavak.hu";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "hu-HU";
/** IANA time zone used for every date shown on the site. */
export const SITE_TIME_ZONE = "Europe/Budapest";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404", "/test", "/example-components"];
