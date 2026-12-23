"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

import type { ServiceItem } from "@/components/sections/service-cards";
import { MediaFrame } from "@/components/ui/media-frame";
import { cn } from "@/lib/cn";
import { requestServiceEnquiry } from "@/lib/service-enquiry";

type ServiceStageProps = {
  label: string;
  services: readonly ServiceItem[];
  href: string;
  actionLabel: string;
  className?: string;
};

/**
 * Laptops: a pinned sliced stage on the left shows the media of whichever service the pointer or
 * keyboard is on; the services are large type rows on the right.
 */
export function ServiceStage({ label, services, href, actionLabel, className }: ServiceStageProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={cn("grid grid-cols-12 items-start gap-16", className)}>
      <div className="sticky top-28 col-span-5">
        <div
          aria-hidden="true"
          className="relative aspect-4/5 overflow-hidden bg-navy-950 slice-tr"
        >
          {services.map(({ name, media }, index) => (
            <div
              key={name}
              className={cn(
                "absolute inset-0 transition-[opacity,scale] duration-700 ease-smooth",
                index === active ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            >
              <MediaFrame media={media} sizes="28rem" />
            </div>
          ))}
        </div>
      </div>
      <ul aria-label={label} className="col-span-7">
        {services.map(({ name }, index) => (
          <li key={name} data-reveal className="border-t border-sky-300/25 last:border-b">
            <a
              href={href}
              onClick={() => requestServiceEnquiry(name)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={cn(
                "group/row -mx-4 flex min-h-28 items-center gap-8 px-4 py-5 transition-[background-color,color] duration-500 ease-smooth focus-visible:outline-offset-0",
                index === active ? "bg-surface text-ink" : "text-surface",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "w-7 shrink-0 text-sm font-semibold transition-colors duration-500 ease-smooth",
                  index === active ? "text-blue-700" : "text-signal",
                )}
              >
                0{index + 1}
              </span>
              <span className="min-w-0 flex-1 font-display text-row">
                <span className="sr-only">{actionLabel}</span> {name}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-11 shrink-0 items-center justify-center rounded-chip border transition-[background-color,color,border-color,rotate] duration-500 ease-smooth",
                  index === active
                    ? "-rotate-45 border-blue-700 bg-blue-700 text-surface"
                    : "border-current",
                )}
              >
                <ArrowRight className="size-5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
