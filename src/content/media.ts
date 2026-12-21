// Every photo of the site, with its alt text. `video` is an optional looping clip in public/video/
// that plays over the photo; without it the photo stands alone.

import type { StaticImageData } from "next/image";

import about from "@/assets/images/about.webp";
import hero from "@/assets/images/hero.webp";
import consulting from "@/assets/images/service-consulting.webp";
import distribution from "@/assets/images/service-distribution.webp";
import healthcare from "@/assets/images/service-healthcare.webp";
import partnerships from "@/assets/images/service-partnerships.webp";

export type Media = {
  image: StaticImageData;
  alt: string;
  video?: string;
};

export const MEDIA = {
  hero: {
    image: hero,
    alt: "Green and white capsules beside a foil blister pack on a dark green surface",
    video: "/video/hero.mp4",
  },
  distribution: {
    image: distribution,
    alt: "Pallet jack in an aisle of a pharmaceutical warehouse with tall racking",
  },
  healthcare: {
    image: healthcare,
    alt: "Gloved hands holding a glass vial and a pipette in a laboratory",
  },
  partnerships: {
    image: partnerships,
    alt: "Two business professionals shaking hands across a table",
  },
  consulting: {
    image: consulting,
    alt: "Overhead view of a desk with a notebook, pen, tablet, coffee and a plant",
  },
  about: {
    image: about,
    alt: "Insulated cargo crates being loaded into an aircraft at dawn",
    video: "/video/about.mp4",
  },
} as const satisfies Record<string, Media>;
