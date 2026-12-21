"use client";

import { ArrowRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/cn";
import { requestServiceEnquiry } from "@/lib/service-enquiry";

type Service = {
  name: string;
  image: StaticImageData;
  alt: string;
};

type ServiceCardsProps = {
  label: string;
  services: readonly Service[];
  href: string;
  actionLabel: string;
  className?: string;
};

/**
 * Photo cards with an arch crop. Phones swipe them sideways with scroll snap; from tablet they sit in
 * two columns, the second dropped for a staggered rhythm. Each card sends its service to the contact form.
 */
export function ServiceCards({ label, services, href, actionLabel, className }: ServiceCardsProps) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-x-6 md:gap-y-10 md:overflow-visible md:px-0 md:pb-16 md:[&>li:nth-child(even)]:translate-y-16",
        className,
      )}
    >
      {services.map(({ name, image, alt }, index) => (
        <li key={name} data-reveal className="w-[78%] shrink-0 snap-start md:w-auto">
          <a
            href={href}
            onClick={() => requestServiceEnquiry(name)}
            className="group/card flex flex-col gap-4"
          >
            <span className="relative block aspect-4/5 overflow-hidden rounded-t-full bg-sage-200">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 1280px) 22rem, (min-width: 768px) 44vw, 78vw"
                className="object-cover transition-transform duration-700 ease-smooth group-hover/card:scale-105 group-focus-visible/card:scale-105"
              />
            </span>
            <span className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="w-7 shrink-0 text-sm font-semibold text-forest-700"
              >
                0{index + 1}
              </span>
              <span className="min-w-0 flex-1 font-display text-2xl leading-tight">
                <span className="sr-only">{actionLabel}</span> {name}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/30 transition-[background-color,color,border-color,rotate] duration-500 ease-smooth group-hover/card:-rotate-45 group-hover/card:border-forest-950 group-hover/card:bg-forest-950 group-hover/card:text-signal group-focus-visible/card:-rotate-45 group-focus-visible/card:border-forest-950 group-focus-visible/card:bg-forest-950 group-focus-visible/card:text-signal"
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
