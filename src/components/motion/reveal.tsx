"use client";

import { useRef, type ReactNode } from "react";

import { replayOnScroll } from "@/components/motion/replay-on-scroll";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type RevealProps = {
  className?: string;
  children: ReactNode;
};

const ITEMS = "[data-reveal], [data-reveal-children] > *";
const NO_CLIP = "inset(0% 0% 0% 0%)";

// Each kind animates only its own properties, so a plain rise never clips what hangs over its edge.
const MOVES = {
  // Opacity, not visibility: a link that is still waiting must stay reachable by keyboard.
  rise: { hidden: { y: 48, opacity: 0 }, shown: { y: 0, opacity: 1 } },
  // For lists that swipe: moving up or down would make them scroll vertically.
  side: { hidden: { x: 72, opacity: 0 }, shown: { x: 0, opacity: 1 } },
  // Rises out of a fixed line at its own bottom edge: the clip shrinks as fast as it climbs.
  mask: {
    hidden: { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" },
    shown: { yPercent: 0, clipPath: NO_CLIP, clearProps: "clipPath" },
  },
  // Wipes in from the right along the diagonal of the K.
  cut: {
    hidden: { clipPath: "polygon(124% 0%, 124% 0%, 124% 100%, 100% 100%)" },
    shown: {
      clipPath: "polygon(24% 0%, 124% 0%, 124% 100%, 0% 100%)",
      clearProps: "clipPath",
      duration: 1.3,
    },
  },
} as const;

const moveOf = (item: HTMLElement) => {
  const kind = item.dataset.reveal;
  return kind === "mask" || kind === "cut" || kind === "side" ? MOVES[kind] : MOVES.rise;
};

/**
 * Brings each `[data-reveal]` element, and each child of a `[data-reveal-children]`, into place every
 * time it scrolls into view. They are only hidden after hydration, so nothing is lost without JS or
 * with reduced motion.
 */
export function Reveal({ className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        return replayOnScroll(gsap.utils.toArray<HTMLElement>(ITEMS), {
          hide: (item) => gsap.set(item, { ...moveOf(item).hidden, overwrite: true }),
          show: (item, delay) =>
            gsap.to(item, {
              duration: 0.9,
              delay,
              ease: "power3.out",
              overwrite: true,
              ...moveOf(item).shown,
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
