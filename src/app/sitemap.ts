import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";

const PATHS = ["/"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, SITE.url).toString() }));
}
