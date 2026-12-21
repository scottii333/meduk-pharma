// The four services named in the company profile, each with its media.

import { MEDIA } from "@/content/media";

export const SERVICES_SECTION = {
  title: "What we do",
  intro: "We develop and distribute pharmaceutical products to international quality standards.",
  cta: "Talk to our team",
  // Screen readers hear "Ask about Healthcare Solutions" on each service link.
  ask: "Ask about",
} as const;

export const SERVICES = [
  { name: "Pharmaceutical Distribution", media: MEDIA.distribution },
  { name: "Healthcare Solutions", media: MEDIA.healthcare },
  { name: "Strategic Partnerships", media: MEDIA.partnerships },
  { name: "Consulting & Advisory", media: MEDIA.consulting },
] as const;
