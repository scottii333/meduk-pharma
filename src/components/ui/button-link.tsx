import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "signal" | "ghost";

// Only paint and transform transition, so hovers and presses stay smooth without layout work.
const BASE =
  "group/btn relative isolate inline-flex min-h-11 items-center justify-center gap-3 overflow-hidden rounded-pill px-5 text-sm font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-smooth active:scale-97 lg:min-h-12 lg:px-6 lg:text-base";

const VARIANTS: Record<Variant, string> = {
  // The navy layer fades in over the gradient on hover: background images cannot transition, opacity can.
  primary:
    "bg-brand-button text-surface after:absolute after:inset-0 after:-z-10 after:bg-navy-900 after:opacity-0 after:transition-opacity after:duration-300 after:ease-smooth hover:after:opacity-100",
  outline: "border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-surface",
  signal: "bg-signal text-navy-950 hover:bg-surface",
  ghost: "border border-sky-300/60 text-surface hover:border-surface hover:bg-surface/10",
};

// The chip with an arrow takes the opposite colour of the button.
const ARROW: Record<Variant, string> = {
  primary: "bg-signal text-navy-950",
  outline: "bg-blue-700 text-surface group-hover/btn:bg-surface group-hover/btn:text-blue-700",
  signal: "bg-navy-950 text-signal",
  ghost: "bg-surface text-navy-950",
};

/** Class string for a button, shared by links and real `<button>` elements. */
export function buttonClass(variant: Variant = "primary", className = "", hasArrow = false) {
  return cn(BASE, VARIANTS[variant], hasArrow && "py-1.5 pr-1.5 lg:pr-1.5", className);
}

/** The small chip with an arrow that ends a button; it nudges forward on hover. */
export function ButtonArrow({ variant = "primary" }: { variant?: Variant }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-chip transition-transform duration-300 ease-smooth group-hover/btn:translate-x-0.5 lg:size-9",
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
