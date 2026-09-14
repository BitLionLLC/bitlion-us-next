import { rawCatalog } from "@/lib/catalog";

/**
 * The public product manifest, served at /apps.json.
 *
 * BitLion's individual product sites read this at build time to list the rest
 * of the catalog, so the path has to keep working exactly as it did when the
 * file sat in the CRA `public/` folder. It is public data, hence the open CORS
 * header — a site fetching it from the browser should not have to proxy it.
 */
/** The manifest is baked into the bundle, so the response can be prerendered. */
export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(rawCatalog, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
