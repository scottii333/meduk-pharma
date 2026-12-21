// The four services named in the company profile, each with its photo.

import consulting from "@/assets/images/service-consulting.webp";
import distribution from "@/assets/images/service-distribution.webp";
import healthcare from "@/assets/images/service-healthcare.webp";
import partnerships from "@/assets/images/service-partnerships.webp";

export const SERVICES_SECTION = {
  title: "What we do",
  intro: "We develop and distribute pharmaceutical products to international quality standards.",
  cta: "Talk to our team",
  // Screen readers hear "Ask about Healthcare Solutions" on each service link.
  ask: "Ask about",
} as const;

export const SERVICES = [
  {
    name: "Pharmaceutical Distribution",
    image: distribution,
    alt: "Pallet jack in an aisle of a pharmaceutical warehouse with tall racking",
  },
  {
    name: "Healthcare Solutions",
    image: healthcare,
    alt: "Gloved hands holding a glass vial and a pipette in a laboratory",
  },
  {
    name: "Strategic Partnerships",
    image: partnerships,
    alt: "Two business professionals shaking hands across a table",
  },
  {
    name: "Consulting & Advisory",
    image: consulting,
    alt: "Overhead view of a desk with a notebook, pen, tablet, coffee and a plant",
  },
] as const;
