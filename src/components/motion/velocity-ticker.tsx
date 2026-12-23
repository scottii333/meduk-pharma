"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const BOOST = { divisor: 300, max: 5, settle: 1.2 } as const;

type VelocityTickerProps = {
  className?: string;
  children: ReactNode;
};

/** Speeds up the CSS marquees inside it while the page scrolls fast, then lets them settle. */
export function VelocityTicker({ className, children }: VelocityTickerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const speed = { rate: 1 };
        const apply = () =>
          root.getAnimations({ subtree: true }).forEach((animation) => {
            animation.playbackRate = speed.rate;
          });
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            speed.rate = 1 + Math.min(Math.abs(self.getVelocity()) / BOOST.divisor, BOOST.max);
            apply();
            gsap.to(speed, { rate: 1, duration: BOOST.settle, overwrite: true, onUpdate: apply });
          },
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
