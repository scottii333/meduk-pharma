import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MedukMark } from "@/components/ui/meduk-mark";
import { NAV_LINKS, SITE } from "@/content/site";

import { HeaderShell } from "./header-shell";
import { MobileNav } from "./mobile-nav";

// Each link draws an underline from the left on hover and focus.
const NAV_LINK =
  "relative py-3 text-sm font-medium after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-smooth hover:after:scale-x-100 focus-visible:after:scale-x-100";

/** Full-width sticky header: see-through over the hero, solid paper below it. */
export function SiteHeader() {
  return (
    <HeaderShell>
      <Container className="flex h-20 items-center gap-8">
        <a
          href="#top"
          aria-label={`${SITE.name} home`}
          className="mr-auto inline-flex min-h-11 shrink-0 items-center"
        >
          <MedukMark discClassName="fill-signal transition-[fill] duration-300 group-data-[solid=true]/header:fill-forest-600" />
        </a>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={NAV_LINK}>
              {link.label}
            </a>
          ))}
        </nav>
        <ButtonLink
          href="#contact"
          variant="signal"
          className="hidden group-data-[solid=true]/header:bg-forest-700 group-data-[solid=true]/header:text-paper group-data-[solid=true]/header:hover:bg-forest-800 md:inline-flex lg:min-h-11 lg:px-5 lg:text-sm"
        >
          Contact us
        </ButtonLink>
        <MobileNav />
      </Container>
    </HeaderShell>
  );
}
