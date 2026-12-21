"use client";

import { ArrowRight } from "lucide-react";

import { requestServiceEnquiry } from "@/lib/service-enquiry";

type ServiceIndexProps = {
  label: string;
  services: readonly string[];
  href: string;
  actionLabel: string;
  className?: string;
};

/** Numbered list of services; each row turns dark on hover and sends that service to the contact form. */
export function ServiceIndex({ label, services, href, actionLabel, className }: ServiceIndexProps) {
  return (
    <ul aria-label={label} className={className}>
      {services.map((name, index) => (
        <li key={name} data-reveal className="border-t border-ink/20 last:border-b">
          <a
            href={href}
            onClick={() => requestServiceEnquiry(name)}
            className="group/row -mx-4 flex min-h-24 items-center gap-4 px-4 py-5 transition-[background-color,color] duration-500 ease-smooth hover:bg-forest-950 hover:text-paper focus-visible:bg-forest-950 focus-visible:text-paper lg:min-h-28 lg:gap-8"
          >
            <span
              aria-hidden="true"
              className="w-7 shrink-0 text-sm font-semibold text-forest-700 transition-colors duration-500 ease-smooth group-hover/row:text-signal group-focus-visible/row:text-signal"
            >
              0{index + 1}
            </span>
            <span className="min-w-0 flex-1 font-display text-row">
              <span className="sr-only">{actionLabel}</span> {name}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-current transition-[background-color,color,border-color,rotate] duration-500 ease-smooth group-hover/row:-rotate-45 group-hover/row:border-signal group-hover/row:bg-signal group-hover/row:text-ink group-focus-visible/row:-rotate-45 group-focus-visible/row:border-signal group-focus-visible/row:bg-signal group-focus-visible/row:text-ink"
            >
              <ArrowRight className="size-5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
