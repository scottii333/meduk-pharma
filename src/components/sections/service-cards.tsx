"use client";

import { ArrowRight } from "lucide-react";

import { MediaFrame } from "@/components/ui/media-frame";
import type { Media } from "@/content/media";
import { cn } from "@/lib/cn";
import { requestServiceEnquiry } from "@/lib/service-enquiry";

export type ServiceItem = {
  name: string;
  media: Media;
};

type ServiceCardsProps = {
  label: string;
  services: readonly ServiceItem[];
  href: string;
  actionLabel: string;
  className?: string;
};

/** Phones and tablets: photo cards with a sliced corner that swipe sideways with scroll snap. */
export function ServiceCards({ label, services, href, actionLabel, className }: ServiceCardsProps) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6",
        className,
      )}
    >
      {services.map(({ name, media }, index) => (
        <li key={name} className="w-[78%] shrink-0 snap-start sm:w-[44%]">
          <a
            href={href}
            onClick={() => requestServiceEnquiry(name)}
            className="group/card flex flex-col gap-4"
          >
            <span
              data-reveal="image"
              className="relative block aspect-4/5 overflow-hidden bg-sky-200 slice-tr"
            >
              <MediaFrame
                media={media}
                sizes="(min-width: 640px) 44vw, 78vw"
                className="transition-transform duration-700 ease-smooth group-focus-visible/card:scale-105 group-active/card:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 inline-flex size-12 items-center justify-center bg-surface text-ink transition-[background-color,color] duration-300 ease-smooth group-active/card:bg-signal"
              >
                <ArrowRight className="size-5" />
              </span>
            </span>
            <span className="flex items-baseline gap-3">
              <span aria-hidden="true" className="w-6 shrink-0 text-sm font-semibold text-signal">
                0{index + 1}
              </span>
              <span className="min-w-0 flex-1 font-display text-xl leading-tight break-words text-surface sm:text-2xl">
                <span className="sr-only">{actionLabel}</span> {name}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
