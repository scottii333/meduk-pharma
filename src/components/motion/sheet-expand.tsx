"use client";

import { useRef } from "react";

import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// Never wider than the container's side padding, so the copy stays on the sheet while it grows.
const INSET = "2.4%";
const RADIUS = "round 3rem 3rem 0 0";

/**
 * The gradient sheet behind a type B section. It widens to full bleed as it scrolls up (tablet and
 * up); `under` is the surface of the section above, which shows beside it until then.
 */
export function SheetExpand({ under }: { under: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const sheet = ref.current;
    if (!sheet) return;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      gsap.fromTo(
        sheet,
        { clipPath: `inset(0% ${INSET} 0% ${INSET} ${RADIUS})` },
        {
          clipPath: `inset(0% 0% 0% 0% ${RADIUS})`,
          ease: "none",
          scrollTrigger: { trigger: sheet, start: "top bottom", end: "top 25%", scrub: 0.4 },
        },
      );
    });
    return () => mm.revert();
  });

  return (
    <>
      <span aria-hidden="true" className={cn("absolute inset-x-0 top-10 bottom-0 -z-20", under)} />
      <span
        ref={ref}
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-t-band bg-brand"
      />
    </>
  );
}
