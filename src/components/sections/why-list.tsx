"use client";

import { useEffect, useRef, useState } from "react";

import { MediaStack } from "@/components/sections/media-stack";
import { MediaFrame } from "@/components/ui/media-frame";
import type { Media } from "@/content/media";
import { cn } from "@/lib/cn";

type Reason = { title: string; fact: string; media: Media };

type WhyListProps = {
  reasons: readonly Reason[];
};

// A row counts as current while it crosses the middle band of the screen.
const MIDDLE_BAND = "-45% 0px -45% 0px";

/**
 * Laptops: a sliced photo stays pinned on the left and crossfades to the photo of whichever reason
 * is crossing the middle of the screen. Phones: each reason carries its own photo and numeral.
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
        <div className="sticky top-32 aspect-4/5 max-w-md overflow-hidden bg-navy-950 slice-tr">
          <MediaStack items={reasons.map((item) => item.media)} active={active} sizes="28rem" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-navy-950/85 to-transparent p-6 pt-24">
            <span className="font-display text-7xl leading-none">0{active + 1}</span>
            <span className="text-sm font-semibold tracking-widest text-sky-100">
              0{active + 1} / 0{reasons.length}
            </span>
          </div>
        </div>
      </div>
      <ol className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-6 lg:col-span-7">
        {reasons.map((reason, index) => (
          <li
            key={reason.title}
            ref={(node) => {
              rows.current[index] = node;
            }}
            className={cn(
              "relative flex flex-col gap-4 border-t border-sky-300/25 py-10 transition-opacity duration-700 ease-smooth lg:min-h-[44svh] lg:justify-center lg:py-0",
              index !== active && "lg:opacity-40",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute -top-px left-0 h-0.5 w-full origin-left bg-signal transition-[scale] duration-900 ease-smooth",
                index <= active ? "scale-x-100" : "scale-x-0",
              )}
            />
            <div
              data-reveal="image"
              className="relative aspect-16/10 overflow-hidden bg-navy-950 slice-tr lg:hidden"
            >
              <MediaFrame media={reason.media} sizes="(min-width: 640px) 40rem, 100vw" />
            </div>
            <span aria-hidden="true" className="font-display text-5xl text-signal lg:hidden">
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
