import Icon from "@/components/Icon";
import type { Offer } from "@/lib/catalog";

/**
 * One row of the link page.
 *
 * The whole card is a click target, but the App Store badge on a shipped app
 * has to go somewhere else — so the card is not one big anchor. Instead the
 * title's anchor is stretched over the card with `::after`, and the badge's
 * anchor sits above it. Two real links, valid markup, both in the HTML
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

      {offer.appStoreUrl ? (
        <a
          className="app-store-badge"
          href={offer.appStoreUrl}
          target="_blank"
          rel="noreferrer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a fixed-size
              SVG badge has nothing for the image optimizer to do. */}
          <img
            src="/app_store.svg"
            alt={`Download ${offer.title} on the App Store`}
            width={150}
            height={50}
          />
        </a>
      ) : offer.icon ? (
        <span className="fa-icon">
          <Icon icon={offer.icon} color={offer.iconColor} />
        </span>
      ) : null}
    </li>
  );
}
