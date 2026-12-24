"use client";

import { useRef, type ReactNode } from "react";

import { replayOnScroll } from "@/components/motion/replay-on-scroll";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type CapSlideProps = {
  className?: string;
  children: ReactNode;
};

const SLIDE = { duration: 1.1, ease: "power3.inOut" } as const;

/** The cap and word of a capsule, with the cap's distance to the far end measured now. */
function partsOf(capsule: HTMLElement) {
  const cap = capsule.querySelector<HTMLElement>("[data-cap]");
  const word = capsule.querySelector<HTMLElement>("[data-word]");
  const isEndCap = cap?.dataset.cap === "end";
  const travel = capsule.offsetWidth - (cap?.offsetWidth ?? 0);
  return {
    cap,
    word,
    farEnd: { x: isEndCap ? -travel : travel },
    covered: { clipPath: isEndCap ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" },
  };
}

/**
 * Closes a list of capsules every time it scrolls into view: each `[data-cap]` starts at the far end
 * of its `[data-capsule]`, slides to its own end and leaves the `[data-word]` readable behind it.
 */
export function CapSlide({ className, children }: CapSlideProps) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        return replayOnScroll(gsap.utils.toArray<HTMLElement>("[data-capsule]"), {
          hide: (capsule) => {
            const { cap, word, farEnd, covered } = partsOf(capsule);
            gsap.set(cap, { ...farEnd, overwrite: true });
            gsap.set(word, { ...covered, overwrite: true });
          },
          // Starts from a fresh measurement, because the screen may have changed size while it waited.
          show: (capsule, delay) => {
            const { cap, word, farEnd, covered } = partsOf(capsule);
            const timing = { ...SLIDE, delay, overwrite: true };
            gsap.fromTo(cap, farEnd, { x: 0, ...timing });
            gsap.fromTo(word, covered, { clipPath: "inset(0% 0% 0% 0%)", ...timing });
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
