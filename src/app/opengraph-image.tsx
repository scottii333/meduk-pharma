import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { HERO } from "@/content/home";
import { GROUP, SITE } from "@/content/site";

export const alt = `${SITE.name}: ${HERO.headline} ${HERO.headlineEmphasis} A UK-based member of ${GROUP.name}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse cannot read CSS tokens, so the brand colours are repeated here.
const COLOR = { paper: "#f5f9fc", ink: "#062946", soft: "#3f566b", blue: "#1988b7" } as const;

// Cached so the share image is built once, at build time, and the route stays static.
async function readLogo(): Promise<string> {
  "use cache";
  return readFile(join(process.cwd(), "src/assets/images/logo.svg"), "base64");
}

export default async function OpenGraphImage() {
  const logo = await readLogo();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 72,
        background: COLOR.paper,
        color: COLOR.ink,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 640 }}>
        <div style={{ fontSize: 76, lineHeight: 1.04, letterSpacing: -2 }}>
          {`${HERO.headline} ${HERO.headlineEmphasis}`}
        </div>
        <div style={{ width: 120, height: 6, background: COLOR.blue }} />
        <div style={{ fontSize: 30, color: COLOR.soft }}>{`${HERO.location} ${HERO.group}`}</div>
      </div>
      <img src={`data:image/svg+xml;base64,${logo}`} width={384} height={450} alt="" />
    </div>,
    size,
  );
}
