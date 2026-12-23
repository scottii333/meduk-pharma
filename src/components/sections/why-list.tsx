"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type Reason = { title: string; fact: string };

type WhyListProps = {
  reasons: readonly Reason[];
};

// The pinned numeral is the section's picture, so its 12rem size sits outside the type scale. Rows that are not current dim on laptops.
// A row counts as current while it crosses the middle band of the screen.
const MIDDLE_BAND = "-45% 0px -45% 0px";

/**
 * Laptops: a huge numeral stays pinned on the left and changes as each reason scrolls through the
 * middle of the screen. Phones: each reason carries its own numeral.
 */
export function WhyList({ reasons }: WhyListProps) {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(rows.current.indexOf(entry.target as HTMLLIElement));
        });
      },
      { rootMargin: MIDDLE_BAND },
    );
    rows.current.forEach((row) => row && observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid lg:grid-cols-12 lg:gap-16">
      <div aria-hidden="true" className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-1/3 h-52">
          {reasons.map((reason, index) => (
            <span
              key={reason.title}
              className={cn(
                "absolute inset-0 font-display text-[12rem] leading-none text-signal/35 transition-[opacity,translate] duration-700 ease-smooth",
                index === active ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
              )}
            >
              0{index + 1}
            </span>
          ))}
          <span className="absolute bottom-0 left-0 text-sm font-semibold tracking-widest text-sky-300">
            0{active + 1} / 0{reasons.length}
          </span>
        </div>
      </div>
      <ol className="lg:col-span-7">
        {reasons.map((reason, index) => (
          <li
            key={reason.title}
            ref={(node) => {
              rows.current[index] = node;
            }}
            className={cn(
              "flex flex-col justify-center gap-4 border-t border-sky-300/25 py-14 transition-opacity duration-700 ease-smooth lg:min-h-[32svh] lg:py-0",
              index !== active && "lg:opacity-40",
            )}
          >
            <span aria-hidden="true" className="font-display text-6xl text-signal lg:hidden">
              0{index + 1}
            </span>
            <h3 className="font-display text-title tracking-display">{reason.title}</h3>
            <p className="text-lg text-sky-300">{reason.fact}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
