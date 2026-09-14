# bitlion-us-next

The site behind **https://www.bitlion.us** — BitLion's link page — as a Next.js
App Router project. It replaces the create-react-app site in
[`bitlion-yt-links`](https://github.com/BitLionLLC/bitlion-yt-links).

## Why it was rewritten

The CRA version shipped an empty `<div id="root">` and fetched `apps.json` from
a `useEffect`, so a crawler that didn't run JavaScript saw no headline, no
products and no way to get in touch. Everything is now rendered on the server:
the headline, every offer, and the contact path are all in the first HTML
response.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start
npm run lint
```

## Layout

| Path | What it is |
| --- | --- |
| `app/page.tsx` | The link page. A Server Component — the catalog is resolved while the HTML is produced. |
| `app/contact/page.tsx` | Contact page, linked from the footer of every route. |
| `app/layout.tsx` | Site-wide metadata, the Organization JSON-LD, GTM and GA4. |
| `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts` | Generated `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`. |
| `app/opengraph-image.tsx`, `app/contact/opengraph-image.tsx` | The share card, both re-exporting `lib/og-image.tsx`. |
| `app/apps.json/route.ts` | Serves `data/apps.json` at `/apps.json`, the path the product sites read. |
| `lib/site.ts` | Every fact the site states about itself: origin, copy, support address, analytics IDs. |
| `lib/catalog.ts` | Turns the manifest into the offers the page renders. |
| `lib/icons.ts`, `components/Icon.tsx` | Font Awesome path data rendered as inline SVG, with no Font Awesome React runtime. |

There are no Client Components. Nothing on either page needs JavaScript to
work — including the cards, where the row links to the product and the App
Store badge links to the listing, using a stretched anchor rather than a click
handler.

## The catalog

`data/apps.json` is the single source of truth for BitLion's products. It is
both rendered by this site and served verbatim at `/apps.json`, which is where
the individual product sites (autodarkmode.com and friends) read the rest of
the catalog from at build time. Adding a product is an edit to that file; give
it a `linkList` block for it to appear on this page.

Product icons stay in `public/apps/icons/`, served at the same paths the
manifest names.
