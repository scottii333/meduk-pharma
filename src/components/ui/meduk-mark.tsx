import { SITE } from "@/content/site";
import { cn } from "@/lib/cn";

type MedukMarkProps = {
  className?: string;
  discClassName?: string;
};

// "Pharma": whatever follows the short name in the full company name.
const SUFFIX = SITE.name.slice(SITE.shortName.length).trim();

/** Stopgap logo (an apothecary arch around a dose disc) until the real logo file arrives. */
export function MedukMark({ className, discClassName = "fill-signal" }: MedukMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg aria-hidden="true" viewBox="0 0 32 36" className="h-9 w-8 shrink-0 overflow-visible">
        <path
          d="M3 35V16a13 13 0 0 1 26 0v19"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle cx="16" cy="18" r="5.5" className={discClassName} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.7rem] tracking-display">{SITE.shortName}</span>{" "}
        <span className="mt-1 text-[0.6875rem] font-medium tracking-[0.3em] uppercase">
          {SUFFIX}
        </span>
      </span>
    </span>
  );
}
