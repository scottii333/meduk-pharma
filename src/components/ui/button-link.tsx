import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "signal" | "ghost";

// Only paint and transform transition, so hovers and presses stay smooth without layout work.
const BASE =
  "group/btn inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-smooth active:scale-97 lg:min-h-12 lg:gap-3 lg:px-6 lg:text-base";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-forest-700 text-paper hover:bg-forest-800",
  outline: "border border-forest-700 text-forest-700 hover:bg-forest-700 hover:text-paper",
  signal: "bg-signal text-ink hover:bg-paper",
  ghost: "border border-sage-300/60 text-paper hover:border-paper hover:bg-paper/10",
};

// The round arrow inside the pill takes the opposite colour of the pill.
const ARROW: Record<Variant, string> = {
  primary: "bg-signal text-ink",
  outline: "bg-forest-700 text-paper group-hover/btn:bg-paper group-hover/btn:text-forest-800",
  signal: "bg-forest-950 text-signal",
  ghost: "bg-paper text-ink",
};

/** Class string for a pill button, shared by links and real `<button>` elements. */
export function buttonClass(variant: Variant = "primary", className = "", hasArrow = false) {
  return cn(BASE, VARIANTS[variant], hasArrow && "py-1.5 pr-1.5 lg:pr-1.5", className);
}

/** The filled circle with an arrow that sits at the end of a pill; it nudges forward on hover. */
export function ButtonArrow({ variant = "primary" }: { variant?: Variant }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-smooth group-hover/btn:translate-x-0.5 group-hover/btn:-rotate-45 lg:size-9",
        ARROW[variant],
      )}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  hasArrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  hasArrow = false,
  className,
  children,
}: ButtonLinkProps) {
  return (
    <a href={href} className={buttonClass(variant, className, hasArrow)}>
      {children}
      {hasArrow && <ButtonArrow variant={variant} />}
    </a>
  );
}
