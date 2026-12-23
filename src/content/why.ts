import { MEDIA } from "@/content/media";

// "Why Choose Us" from the company profile; each fact is one short line from the same source.

export const WHY = {
  title: "Why Meduk",
  reasons: [
    { title: "Innovative Products", fact: "Pharmaceutical development", media: MEDIA.healthcare },
    { title: "Reliable Supply Chain", fact: "Cross-border supply", media: MEDIA.distribution },
    {
      title: "International Compliance",
      fact: "International quality standards",
      media: MEDIA.consulting,
    },
    { title: "Community Impact", fact: "Underserved communities", media: MEDIA.partnerships },
  ],
} as const;
