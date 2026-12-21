import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  poweredByHeader: false,
  // Plain HTML in `out/` for cPanel and any other static host; no Node server needed.
  output: "export",
  // The export has no image server; the photos are resized and compressed to WebP at the source.
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
