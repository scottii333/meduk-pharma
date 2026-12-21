import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";

export const dynamic = "force-static";

// AI crawlers are allowed on purpose: GEO needs ChatGPT, Claude, Perplexity and Gemini to read the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
