"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

import type { ServiceItem } from "@/components/sections/service-cards";
import { MediaStack } from "@/components/sections/media-stack";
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
 * Laptops: the services as large type on the left; the photo on the right, placed against the nearest
 * positioned parent, follows whichever service the pointer or keyboard is on.
 */
export function ServiceStage({ label, services, href, actionLabel, className }: ServiceStageProps) {
  const [active, setActive] = useState(0);

  return (
    <>
      <div
        aria-hidden="true"
        data-reveal="cut"
        className={cn("absolute inset-y-0 right-0 w-[52%]", className)}
      >
        <MediaStack items={services.map((item) => item.media)} active={active} sizes="55rem" />
      </div>
      <ul aria-label={label} className={cn("relative w-[54%]", className)}>
        {services.map(({ name }, index) => (
          <li key={name} data-reveal>
            <a
              href={href}
              onClick={() => requestServiceEnquiry(name)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              data-active={index === active}
              className="group/row inline-flex min-h-18 items-center text-sky-300 transition-colors duration-500 ease-smooth data-[active=true]:text-surface"
            >
              {/* The arrow slides in from the left and pushes the name along; both move by transform. */}
              <span
                aria-hidden="true"
                className="-mr-11 inline-flex size-11 shrink-0 -translate-x-4 items-center justify-center bg-signal text-navy-950 opacity-0 transition-[translate,opacity] duration-500 ease-smooth group-data-[active=true]/row:translate-x-0 group-data-[active=true]/row:opacity-100"
              >
                <ArrowRight className="size-5" />
              </span>
              <span className="font-display text-row transition-[translate] duration-500 ease-smooth group-data-[active=true]/row:translate-x-15">
                <span className="sr-only">{actionLabel}</span> {name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
