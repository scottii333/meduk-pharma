"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

type RevealProps = {
  className?: string;
  children: ReactNode;
};

const RISE = { distance: 48, duration: 0.9, stagger: 0.1, start: "top 88%" } as const;
// `data-reveal="mask"` rises out of a fixed line at its own bottom edge: the clip shrinks as fast as it climbs.
const HIDDEN = {
  rise: { y: RISE.distance, autoAlpha: 0 },
  mask: { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" },
  image: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 },
  line: { scaleX: 0 },
} as const;

const hiddenFor = (kind?: string) =>
  kind === "mask" || kind === "image" || kind === "line" ? HIDDEN[kind] : HIDDEN.rise;

/**
 * `data-reveal="image"` wipes a photo up while it settles from a zoom. Brings each `[data-reveal]` child into place the first time it scrolls into view; children that
 * arrive together follow one another. They are only hidden after hydration, so nothing is lost
 * without JS or with reduced motion.
 */
export function Reveal({ className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        items.forEach((item) => gsap.set(item, hiddenFor(item.dataset.reveal)));
        ScrollTrigger.batch(items, {
          start: RISE.start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              yPercent: 0,
              scale: 1,
              scaleX: 1,
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: RISE.duration,
              ease: "power3.out",
              stagger: RISE.stagger,
              overwrite: true,
              clearProps: "clipPath,scale",
            }),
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
