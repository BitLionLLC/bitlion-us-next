/**
 * Single source of truth for everything about BitLion that the site states
 * about itself: the canonical origin, the copy in the header, the way to get
 * in touch, and the analytics IDs. Metadata, JSON-LD, the sitemap and the
 * visible page all read from here, so the site can never contradict itself.
 */

export const SITE_URL = "https://www.bitlion.us";

export const SITE_NAME = "BitLion";

export const LEGAL_NAME = "BitLion, LLC";

/** The company's main site, distinct from this link page. */
export const COMPANY_URL = "https://www.thebitlion.com";

/** Mirrors `developer.supportEmail` in the catalog. */
export const SUPPORT_EMAIL = "grant@thebitlion.com";

/** The <h1>. Rendered on the server so crawlers get it without running JS. */
export const HEADLINE = "BitLion";

export const TAGLINE =
  "iPhone apps, browser extensions and web tools, built by a one-person shop in the United States.";

export const DESCRIPTION =
  "BitLion builds iPhone apps, Chrome extensions and web tools — SlowPulse, Budget Plant ID, Med Minder, Auto Dark Mode and Unmangled. Every product, download link and way to reach us, on one page.";

/** Google Tag Manager container, loaded from the root layout. */
export const GTM_CONTAINER_ID = "GTM-TTTGGHKF";

/**
 * GA4 measurement ID. Page views on client-side navigations come from GA4's
 * own enhanced measurement, so don't also send them from React — that counts
 * every in-app navigation twice.
 */
export const GA_MEASUREMENT_ID = "G-48H939LPWB";

/**
 * Profiles that belong to BitLion, used for the `sameAs` array in the
 * Organization schema. Storefronts we merely link to don't belong here.
 */
export const SAME_AS = [
  COMPANY_URL,
  "https://www.etsy.com/shop/DesignByBitLion",
  "https://bitlion.gumroad.com",
];
