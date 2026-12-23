"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type HeroParallaxProps = {
  className?: string;
  children: ReactNode;
};

const DRIFT = { scale: 1.14, y: "8%" } as const;
const SHADE = 0.6;

/**
 * Pushes the hero photo (`[data-photo]`) in and down and dims it (`[data-shade]`) as the hero scrolls away. Tablet and up only,
 * so phones keep a still, cheap hero. Copy and buttons never move.
 */
export function HeroParallax({ className, children }: HeroParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        gsap.to("[data-photo]", {
          scale: DRIFT.scale,
          y: DRIFT.y,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to("[data-shade]", {
          opacity: SHADE,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
