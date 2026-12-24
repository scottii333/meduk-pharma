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

/** Phones and tablets: tall photos that swipe sideways, each cut at the foot to make room for its name. */
export function ServiceCards({ label, services, href, actionLabel, className }: ServiceCardsProps) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-1 sm:-mx-6 sm:scroll-px-6 sm:px-6",
        className,
      )}
    >
      {services.map(({ name, media }) => (
        <li key={name} data-reveal="side" className="w-[78%] shrink-0 snap-start sm:w-[44%]">
          <a
            href={href}
            onClick={() => requestServiceEnquiry(name)}
            className="group/card relative block aspect-3/4 bg-navy-950"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_62%,0_80%)]"
            >
              <MediaFrame
                media={media}
                sizes="(min-width: 640px) 78vw, 110vw"
                className="transition-transform duration-700 ease-smooth group-focus-visible/card:scale-105 group-active/card:scale-105"
              />
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <span className="min-w-0 font-display text-lg leading-tight break-words text-surface min-[375px]:text-xl sm:text-2xl">
                <span className="sr-only">{actionLabel}</span> {name}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center bg-signal text-navy-950 transition-colors duration-300 ease-smooth group-active/card:bg-surface"
              >
                <ArrowRight className="size-5" />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
