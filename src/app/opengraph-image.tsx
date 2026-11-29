import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { SITE_TITLE } from "@/lib/seo";

export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Local Fontsource files, so the build makes no font requests. ImageResponse
// reads woff but not woff2, and Latin and Korean glyphs ship separately. The
// read is synchronous because Cache Components renders the route on every
// request if it awaits file I/O.
const font = (subset: "latin" | "korean") =>
  readFileSync(
    join(
      process.cwd(),
      `node_modules/@fontsource/ibm-plex-sans-kr/files/ibm-plex-sans-kr-${subset}-700-normal.woff`,
    ),
  );

/** Share card in the site's dark palette (see globals.css). */
export default function Image() {
  const { pain, lead, make } = site.headline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#1b1b19",
          color: "#ece7db",
          fontFamily: "Latin, Korean",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#a39e92" }}>
          {`${site.role} / ${site.name}`}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 96,
            lineHeight: 1.25,
          }}
        >
          <div style={{ display: "flex" }}>{`${pain}${lead}`}</div>
          <div style={{ display: "flex", color: "#9db3c4" }}>{make}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a39e92" }}>
          {site.mark}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Latin", data: font("latin"), weight: 700 },
        { name: "Korean", data: font("korean"), weight: 700 },
      ],
    },
  );
}
