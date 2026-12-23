"use client";

import { useRef } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const RADIUS = "round 3rem 3rem 0 0";

/** Widens the type B sheet it sits in from an inset card to full bleed as it scrolls up. Tablet and up only. */
export function SheetExpand() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const sheet = ref.current?.parentElement;
    if (!sheet) return;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      gsap.fromTo(
        sheet,
        { clipPath: `inset(0% 4% 0% 4% ${RADIUS})` },
        {
          clipPath: `inset(0% 0% 0% 0% ${RADIUS})`,
          ease: "none",
          scrollTrigger: { trigger: sheet, start: "top bottom", end: "top 25%", scrub: 0.4 },
        },
      );
    });
    return () => mm.revert();
  });

  return <span ref={ref} aria-hidden="true" className="hidden" />;
}
