"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type ScrollDriftProps = {
  /** Travel as a percentage of the element's own height. */
  from: number;
  to: number;
  scale?: number;
  /** When the travel finishes; content at the end of the page never reaches "bottom top". */
  end?: string;
  className?: string;
  children: ReactNode;
};

/** Moves its content against the scroll while it crosses the screen. Clip it with the parent. */
export function ScrollDrift({
  from,
  to,
  scale = 1,
  end = "bottom top",
  className,
  children,
}: ScrollDriftProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          root,
          { yPercent: from, scale },
          {
            yPercent: to,
            scale,
            ease: "none",
            scrollTrigger: {
              trigger: root.parentElement,
              start: "top bottom",
              end,
              scrub: 0.5,
            },
          },
        );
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
