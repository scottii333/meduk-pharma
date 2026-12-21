"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, type ScrollTrigger, useGSAP } from "@/lib/gsap";

type HeroOrbitProps = {
  className?: string;
  children: ReactNode;
};

// The orbits turn in opposite directions while the arch grows. `origin` is the disc's centre in the art's viewBox.
const ORBIT = {
  outer: 140,
  inner: -220,
  grow: 1.12,
  pinLength: "+=90%",
  origin: "200 210",
} as const;

/**
 * Turns the hero art (`[data-orbit]` rings, `[data-arch]`) as the page scrolls. From tablet width the
 * hero is pinned while it turns; on phones it turns as the hero scrolls away. Copy and buttons never move.
 */
export function HeroOrbit({ className, children }: HeroOrbitProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const spin = (scrollTrigger: ScrollTrigger.Vars) =>
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root, scrub: 0.6, ...scrollTrigger },
          })
          .to("[data-orbit='outer']", { rotation: ORBIT.outer, svgOrigin: ORBIT.origin }, 0)
          .to("[data-orbit='inner']", { rotation: ORBIT.inner, svgOrigin: ORBIT.origin }, 0)
          .to("[data-arch]", { scale: ORBIT.grow, transformOrigin: "50% 100%" }, 0);

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        spin({ start: "top top", end: ORBIT.pinLength, pin: true });
      });
      mm.add(`${MOTION_OK} and (max-width: 767px)`, () => {
        spin({ start: "top top", end: "bottom top" });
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
