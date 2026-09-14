/**
 * The shared share-card image.
 *
 * Next only applies an `opengraph-image` file to its own route segment, and a
 * page that exports its own `openGraph` object replaces whatever it would have
 * inherited — so every route needs its own `opengraph-image` file. They all
 * re-export this, which keeps one card design and one copy of the text.
 */

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { HEADLINE, LEGAL_NAME, TAGLINE } from "@/lib/site";

export const ogAlt = `${HEADLINE} — ${TAGLINE}`;
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function renderOgImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo512.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          padding: 80,
          textAlign: "center",
          backgroundColor: "#1e90ff",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse
            renders with Satori, which has no next/image. */}
        <img src={logoSrc} alt="" width={180} height={180} style={{ borderRadius: 999 }} />
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -1 }}>{HEADLINE}</div>
        <div style={{ fontSize: 34, lineHeight: 1.35, maxWidth: 900, opacity: 0.95 }}>
          {TAGLINE}
        </div>
        <div style={{ fontSize: 24, opacity: 0.8 }}>{LEGAL_NAME}</div>
      </div>
    ),
    ogSize,
  );
}
