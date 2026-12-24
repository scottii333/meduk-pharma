"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type CapsuleOpenProps = {
  className?: string;
  children: ReactNode;
};

// Both ranges end before the spot an "About" link lands on, so a jump always finds the capsule open.
const LAPTOP = { query: "(min-width: 1024px)", start: "top 75%", end: "top 240px" } as const;
const PHONE = { query: "(max-width: 1023.98px)", start: "top 70%", end: "top 200px" } as const;
const SCRUB = 0.5;
const CLOSED_SCALE = 1.12;
const NO_CLIP = "inset(0% 0% 0% 0%)";
// Shares of the opening: the words start a little in and the last one lands as the capsule stops.
const WORDS = { at: 0.15, spread: 0.55, duration: 0.3 } as const;
const WORD_FROM = { opacity: 0, yPercent: 60 } as const;
// Rendered at once, so later words stay hidden until their turn comes.
const WORD_TO = {
  opacity: 1,
  yPercent: 0,
  duration: WORDS.duration,
  immediateRender: true,
} as const;

/**
 * Two `[data-half]`s pull apart on scroll (sideways on laptops, downwards on phones) and uncover the `[data-word]`s of `[data-inside]`.
 * The server HTML is the open capsule, so nothing is hidden without JS or motion.
 */
export function CapsuleOpen({ className, children }: CapsuleOpenProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      const start = root?.querySelector<HTMLElement>('[data-half="start"]');
      const end = root?.querySelector<HTMLElement>('[data-half="end"]');
      const inside = root?.querySelector<HTMLElement>("[data-inside]");
      if (!root || !start || !end || !inside) return;
      const words = inside.querySelectorAll("[data-word]");

      const timelineFor = (range: { start: string; end: string }) =>
        gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: root,
            start: range.start,
            end: range.end,
            scrub: SCRUB,
            // The distances are functions, measured again whenever the layout changes.
            invalidateOnRefresh: true,
          },
        });

      const wordsIn = () => {
        const timeline = gsap.timeline();
        words.forEach((word, index) => {
          const at = WORDS.at + (index / words.length) * WORDS.spread;
          timeline.fromTo(word, WORD_FROM, WORD_TO, at);
        });
        return timeline;
      };

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${LAPTOP.query}`, () => {
        const middle = () => inside.offsetLeft + inside.offsetWidth / 2;
        gsap.set(start, { transformOrigin: "100% 50%" });
        gsap.set(end, { transformOrigin: "0% 50%" });
        timelineFor(LAPTOP)
          .fromTo(
            start,
            { x: () => middle() - start.offsetLeft - start.offsetWidth, scale: CLOSED_SCALE },
            { x: 0, scale: 1 },
            0,
          )
          .fromTo(
            end,
            { x: () => middle() - end.offsetLeft, scale: CLOSED_SCALE },
            { x: 0, scale: 1 },
            0,
          )
          .fromTo(inside, { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: NO_CLIP }, 0)
          .add(wordsIn(), 0);
      });
      mm.add(`${MOTION_OK} and ${PHONE.query}`, () => {
        timelineFor(PHONE)
          .fromTo(
            end,
            { y: () => start.offsetTop + start.offsetHeight - end.offsetTop },
            { y: 0 },
            0,
          )
          .fromTo(inside, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: NO_CLIP }, 0)
          .add(wordsIn(), 0);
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
