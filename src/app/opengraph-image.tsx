import { ImageResponse } from "next/og";

import { HERO } from "@/content/home";
import { GROUP, SITE } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${SITE.name}: ${HERO.headline} ${HERO.headlineEmphasis} A UK-based member of ${GROUP.name}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse cannot read CSS tokens, so the brand colours are repeated here.
const COLOR = { forest: "#06241e", paper: "#faf8f3", signal: "#c8f169", sage: "#9fc2b5" } as const;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: COLOR.forest,
        color: COLOR.paper,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="56" height="56" viewBox="0 0 64 64">
          <path
            d="M16 56V30a16 16 0 0 1 32 0v26"
            fill="none"
            stroke={COLOR.paper}
            strokeWidth="4"
          />
          <circle cx="32" cy="32" r="8" fill={COLOR.signal} />
        </svg>
        <div style={{ fontSize: 40, letterSpacing: -1 }}>{SITE.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ fontSize: 88, lineHeight: 1.04, letterSpacing: -2, maxWidth: 940 }}>
          {`${HERO.headline} ${HERO.headlineEmphasis}`}
        </div>
        <div style={{ fontSize: 30, color: COLOR.sage }}>{`${HERO.location} ${HERO.group}`}</div>
      </div>
    </div>,
    size,
  );
}
