import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { MONOGRAM_ACCENT, MONOGRAM_BODY } from "@/components/brand/paths";
import { site } from "@/config/site";

const font = (weight: 400 | 600) =>
  fs.readFile(
    path.join(process.cwd(), `src/assets/fonts/inter-latin-${weight}-normal.woff`),
  );

/** The 1200x630 social card, carrying the standalone monogram. */
export async function socialCard({ title, detail }: { title: string; detail: string }) {
  const [regular, semibold] = await Promise.all([font(400), font(600)]);
  return new ImageResponse(
    <div
      style={{
        background: "#101C2E",
        color: "#F8FAFC",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Inter",
        height: "100%",
        justifyContent: "space-between",
        padding: 72,
        width: "100%",
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <path
          d="M1200 0V130L700 630H560L1190 0Z"
          fill="none"
          stroke="#2A3A53"
          strokeWidth="2"
        />
        <path d="M1200 400V530L1100 630H970Z" fill="#007F77" />
      </svg>
      <svg width="117" height="91" viewBox="18 18 243 189">
        <path d={MONOGRAM_BODY} fill="#FFFFFF" />
        <path d={MONOGRAM_ACCENT} fill="#007F77" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
        <div
          style={{
            fontSize: title.length > 48 ? 60 : 80,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div style={{ color: "#A9B6C8", fontSize: 32, marginTop: 28 }}>{detail}</div>
      </div>
      <div style={{ color: "#A9B6C8", fontSize: 26 }}>{site.domain}</div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter", data: regular, weight: 400 },
        { name: "Inter", data: semibold, weight: 600 },
      ],
    },
  );
}
