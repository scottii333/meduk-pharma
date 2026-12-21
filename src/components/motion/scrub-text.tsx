"use client";

import { useRef, type ReactNode } from "react";

import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type ScrubTextProps = {
  className?: string;
  children: ReactNode;
};

// Each word starts this far (in timeline seconds) after the one before it. Faded words stay at 0.55
// opacity so even unread text keeps 3:1 contrast (the statement is large text).
const SCRUB = { step: 0.08, start: "top 80%", end: "bottom 50%", fadedWord: 0.55 } as const;

/**
 * Paragraph that fills in word by word as it scrolls through the screen: `[data-word]` spans go from
 * faint to full. The server HTML is the finished paragraph, so it reads fine without JS or with
 * reduced motion.
 */
export function ScrubText({ className, children }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root, start: SCRUB.start, end: SCRUB.end, scrub: 0.5 },
        });
        root.querySelectorAll("[data-word]").forEach((word, index) => {
          timeline.fromTo(
            word,
            { opacity: SCRUB.fadedWord },
            { opacity: 1, duration: 0.3, ease: "none" },
            index * SCRUB.step,
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
