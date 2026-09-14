import Image from "next/image";
import type { Metadata } from "next";
import OfferCard from "@/components/OfferCard";
import SiteFooter from "@/components/SiteFooter";
import { getOffers } from "@/lib/catalog";
import { DESCRIPTION, HEADLINE, SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";

const title = `${SITE_NAME} — apps, browser extensions and web tools`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description: DESCRIPTION },
};

/**
 * The link page. A Server Component: the catalog is resolved while the HTML is
 * being produced, so every offer below is in the first byte of the response
 * rather than arriving later from a fetch in the browser.
 */
export default function Home() {
  const offers = getOffers();

  return (
    <div className="container">
      <main className="App">
        <header className="header">
          <div id="hero-image-container">
            <Image
              src="/MJ.jpg"
              alt={`${SITE_NAME} logo`}
              width={512}
              height={512}
              className="hero-image"
              sizes="200px"
              priority
            />
          </div>
          <h1>{HEADLINE}</h1>
          <p className="tagline">{TAGLINE}</p>
        </header>

        <h2 className="section-heading">What we make</h2>
        <ul className="link-list">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </ul>

        <SiteFooter />
      </main>
    </div>
  );
}
