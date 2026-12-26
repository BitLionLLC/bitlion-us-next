/**
 * The BitLion product catalog.
 *
 * `data/apps.json` is the company's public manifest: this site renders it and
 * also serves it verbatim at /apps.json (see app/apps.json/route.ts), which is
 * where the individual product sites read it from. It is imported rather than
 * read from disk at request time so the offers are baked into the server
 * render with no I/O and no chance of a blank list.
 *
 * A catalog entry only appears on this page when it carries a `linkList`
 * block. Shipped products get a badge per store listing (App Store, Chrome Web
 * Store) in place of the icon; everything else falls back to the Font Awesome
 * icon named in that block.
 */

import catalog from "@/data/apps.json";
import { lookupIcon, type IconName } from "@/lib/icons";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";

export type Offer = {
  id: string;
  href: string;
  title: string;
  icon: IconDefinition | null;
  iconColor: string;
  comingSoon: boolean;
  /** Set when the product has shipped to the App Store. */
  appStoreUrl: string | null;
  /** Set when the product has a live Chrome Web Store listing. */
  chromeWebStoreUrl: string | null;
};

type LinkListBlock = {
  label?: string;
  url: string;
  /**
   * An extension's Chrome Web Store listing. It lives here, with the entry's
   * own `chromeWebStoreUrl` left null, because released iOS apps read that
   * field and would show a button into another vendor's store, which App
   * Store review rejects. They ignore this block and open `websiteUrl`.
   */
  chromeWebStoreUrl?: string;
  icon?: IconName;
  iconColor?: string;
};

type RawCatalog = {
  apps?: CatalogEntry[];
  extensions?: CatalogEntry[];
  saas?: CatalogEntry[];
};

type CatalogEntry = {
  id: string;
  title: string;
  tagline?: string;
  comingSoon?: boolean;
  appStoreUrl?: string | null;
  chromeWebStoreUrl?: string | null;
  linkList?: LinkListBlock;
};

/**
 * Links that aren't products in the catalog. They're appended after
 * everything the catalog contributes, as they were on the original page.
 */
const EXTRA_OFFERS: Offer[] = [
  {
    id: "fluxtrade",
    href: "https://www.fluxtrade.net/?utm_source=bitlionus",
    title: "FluxTrade automated trading strategies",
    icon: lookupIcon(["fas", "dollar-sign"]),
    iconColor: "green",
    comingSoon: false,
    appStoreUrl: null,
    chromeWebStoreUrl: null,
  },
  {
    id: "etsy-shop",
    href: "https://www.etsy.com/shop/DesignByBitLion/?utm_source=bitlionus",
    title: "Our Etsy shop",
    icon: lookupIcon(["fas", "cart-shopping"]),
    iconColor: "blue",
    comingSoon: false,
    appStoreUrl: null,
    chromeWebStoreUrl: null,
  },
  {
    id: "exit-velocity",
    href: "https://bitlion.gumroad.com/",
    title: "Exit Velocity: Escape Your 9-5",
    icon: lookupIcon(["fas", "rocket"]),
    iconColor: "green",
    comingSoon: false,
    appStoreUrl: null,
    chromeWebStoreUrl: null,
  },
  {
    id: "etsy-referral",
    href: "https://etsy.me/3VUHXes",
    title: "Open an Etsy shop and get 40 free listings!",
    icon: lookupIcon(["fas", "cart-shopping"]),
    iconColor: "green",
    comingSoon: false,
    appStoreUrl: null,
    chromeWebStoreUrl: null,
  },
];

function toOffer(entry: CatalogEntry): Offer | null {
  const block = entry.linkList;
  if (!block?.url) return null;

  const comingSoon = entry.comingSoon === true;

  return {
    id: entry.id,
    href: block.url,
    title: block.label || `${entry.title} - ${entry.tagline ?? ""}`.trim(),
    icon: lookupIcon(block.icon),
    iconColor: block.iconColor ?? "black",
    comingSoon,
    // An unreleased product has no listing to send anyone to yet.
    appStoreUrl: !comingSoon ? (entry.appStoreUrl ?? null) : null,
    chromeWebStoreUrl: !comingSoon
      ? (block.chromeWebStoreUrl ?? entry.chromeWebStoreUrl ?? null)
      : null,
  };
}

/**
 * The manifest carries per-kind fields this page doesn't use, and JSON widens
 * its icon tuples to `string[]`, so it is narrowed to the shape we read here.
 */
const manifest = catalog as unknown as RawCatalog;

/** Every offer on the page, catalog first, in catalog order. */
export function getOffers(): Offer[] {
  const entries: CatalogEntry[] = [
    ...(manifest.apps ?? []),
    ...(manifest.extensions ?? []),
    ...(manifest.saas ?? []),
  ];

  const fromCatalog = entries
    .map(toOffer)
    .filter((offer): offer is Offer => offer !== null);

  return [...fromCatalog, ...EXTRA_OFFERS];
}

/** The raw manifest, for the /apps.json route that other sites read. */
export const rawCatalog = catalog;
