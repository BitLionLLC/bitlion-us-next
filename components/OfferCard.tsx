import Icon from "@/components/Icon";
import type { Offer } from "@/lib/catalog";

/**
 * One row of the link page.
 *
 * The whole card is a click target, but the store badges on a shipped
 * product have to go somewhere else — so the card is not one big anchor.
 * Instead the title's anchor is stretched over the card with `::after`, and
 * the badges' anchors sit above it. Real links, valid markup, all in the HTML
 * response, and no JavaScript to intercept the click.
 */
export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <li className="single-link">
      <span className="single-link-label">
        <a className="single-link-a" href={offer.href} target="_blank" rel="noreferrer">
          {offer.title}
        </a>
        {offer.comingSoon ? <span className="coming-soon-chip">Coming soon</span> : null}
      </span>

      {offer.appStoreUrl || offer.chromeWebStoreUrl ? (
        <span className="store-badges">
          {offer.appStoreUrl ? (
            <StoreBadge
              href={offer.appStoreUrl}
              src="/app_store.svg"
              alt={`Download ${offer.title} on the App Store`}
            />
          ) : null}
          {offer.chromeWebStoreUrl ? (
            <StoreBadge
              href={offer.chromeWebStoreUrl}
              src="/add_to_chrome.svg"
              alt={`Add to Chrome: ${offer.title}`}
            />
          ) : null}
        </span>
      ) : offer.icon ? (
        <span className="fa-icon">
          <Icon icon={offer.icon} color={offer.iconColor} />
        </span>
      ) : null}
    </li>
  );
}

function StoreBadge({ href, src, alt }: { href: string; src: string; alt: string }) {
  return (
    <a className="store-badge" href={href} target="_blank" rel="noreferrer">
      {/* eslint-disable-next-line @next/next/no-img-element -- a fixed-size
          SVG badge has nothing for the image optimizer to do. */}
      <img src={src} alt={alt} width={150} height={50} />
    </a>
  );
}
