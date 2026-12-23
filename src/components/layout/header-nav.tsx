"use client";

import { NAV_LINKS } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";

// The current section sits in a pill; the others tint on hover.
const NAV_LINK =
  "inline-flex min-h-11 items-center rounded-pill px-4 text-sm font-medium text-ink-soft transition-[background-color,color] duration-300 ease-smooth hover:bg-sky-100 hover:text-ink aria-[current=true]:bg-sky-100 aria-[current=true]:text-ink";

// "/#services" -> "services": the links work from the 404 and error pages too.
const sectionId = (href: string) => href.split("#")[1] ?? "";

const SECTION_IDS = ["top", ...NAV_LINKS.map((link) => sectionId(link.href)), "values", "contact"];

/** Desktop links, with the section the reader is on marked as current. */
export function HeaderNav() {
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          aria-current={activeId === sectionId(link.href) ? "true" : undefined}
          className={NAV_LINK}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
