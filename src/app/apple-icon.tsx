import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// ImageResponse cannot read CSS tokens, so the brand colours are repeated here.
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#06241e",
      }}
    >
      <svg width="104" height="104" viewBox="0 0 64 64">
        <path d="M16 56V30a16 16 0 0 1 32 0v26" fill="none" stroke="#faf8f3" strokeWidth="4" />
        <circle cx="32" cy="32" r="8" fill="#c8f169" />
      </svg>
    </div>,
    size,
  );
}
