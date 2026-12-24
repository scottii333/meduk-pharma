"use client";

import { useRef, type ReactNode } from "react";

import { replayOnScroll } from "@/components/motion/replay-on-scroll";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type SliceLinesProps = {
  className?: string;
  children: ReactNode;
};

// One steep cut, like the arm of the K. The halves overlap by a hair so no seam shows once they meet.
const LEFT_HALF = "polygon(-10% -60%, 56.2% -60%, 44.2% 160%, -10% 160%)";
const RIGHT_HALF = "polygon(55.8% -60%, 110% -60%, 110% 160%, 43.8% 160%)";
// The sideways part stays under the 16px phone gutter, so nothing pushes the page wider.
const APART = { x: "0.12em", y: "0.42em" } as const;
// When each part of a row starts, in seconds: rule, then line, then fact.
const ORDER = { rule: 0, line: 0.12, fact: 0.45 } as const;

const partsOf = (row: HTMLElement) => {
  const line = row.querySelector("[data-slice]");
  return {
    rule: row.querySelector("[data-rule]"),
    fact: row.querySelector("[data-fact]"),
    left: line?.firstElementChild ?? null,
    right: line?.lastElementChild ?? null,
  };
};

/**
 * A list of `[data-row]`s that builds up every time it scrolls into view: the rule draws, the
 * `[data-slice]` line, cut in two, slides along the cut and joins, and the fact rises. The right half
 * is a copy added only when motion is on, so the page itself holds the words once.
 */
export function SliceLines({ className, children }: SliceLinesProps) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const copies = gsap.utils.toArray<HTMLElement>("[data-slice]").map((line) => {
          const copy = line.firstElementChild?.cloneNode(true) as HTMLElement;
          copy.setAttribute("aria-hidden", "true");
          copy.classList.add("absolute", "inset-0");
          line.append(copy);
          return copy;
        });
        const running = new Map<HTMLElement, gsap.core.Timeline>();

        const stopReplay = replayOnScroll(gsap.utils.toArray<HTMLElement>("[data-row]"), {
          hide: (row) => {
            running.get(row)?.kill();
            const { rule, fact, left, right } = partsOf(row);
            const { x, y } = APART;
            gsap.set(rule, { scaleX: 0 });
            gsap.set(fact, { opacity: 0, y: 24 });
            gsap.set(left, { clipPath: LEFT_HALF, x, y: `-${y}` });
            gsap.set(right, { clipPath: RIGHT_HALF, x: `-${x}`, y, autoAlpha: 1 });
          },
          show: (row, delay) => {
            const { rule, fact, left, right } = partsOf(row);
            const timeline = gsap
              .timeline({ delay, defaults: { duration: 0.9 } })
              .to(rule, { scaleX: 1, ease: "power3.out" }, ORDER.rule)
              .to([left, right], { x: 0, y: 0, ease: "power3.inOut" }, ORDER.line)
              // Whole again: the words drop their clip and the copy steps aside.
              .set(left, { clearProps: "clipPath,transform" })
              .set(right, { autoAlpha: 0 })
              .to(fact, { opacity: 1, y: 0, ease: "power3.out" }, ORDER.fact);
            running.set(row, timeline);
          },
        });
        return () => {
          stopReplay();
          running.forEach((timeline) => timeline.kill());
          copies.forEach((copy) => copy.remove());
        };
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
