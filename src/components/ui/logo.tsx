import Image from "next/image";

import logoFull from "@/assets/images/logo.svg";
import logoMark from "@/assets/images/logo-mark.svg";
import { LOGO_WORDMARK, SITE } from "@/content/site";
import { cn } from "@/lib/cn";

// "Pharma": whatever follows the short name in the full company name.
const SUFFIX = SITE.name.slice(SITE.shortName.length).trim();

/** The owner's full logo, untouched: mark and wordmark. Only on a light surface, where it was drawn to sit. */
export function LogoFull({ className }: { className?: string }) {
  return <Image src={logoFull} alt={`${LOGO_WORDMARK} logo`} className={cn("h-auto", className)} />;
}

/** The MK mark from the logo beside the site name, set as text: the full logo's wordmark is too small at header size. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image src={logoMark} alt="" className="h-9 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.65rem] tracking-display">{SITE.shortName}</span>{" "}
        <span className="mt-1 text-[0.6875rem] font-medium tracking-[0.34em] uppercase">
          {SUFFIX}
        </span>
      </span>
    </span>
  );
}
