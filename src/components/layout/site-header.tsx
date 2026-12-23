import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LogoLockup } from "@/components/ui/logo";
import { SITE } from "@/content/site";

import { HeaderNav } from "./header-nav";
import { MobileNav } from "./mobile-nav";

/**
 * Type A header: a white pill that floats over the hero and every section after it, so the full-colour
 * logo always sits on the light ground it was drawn for. It is exactly 5rem tall including its margin,
 * which is the offset the hero is pulled up by.
 */
export function SiteHeader() {
  return (
    <header className="pointer-events-none sticky top-0 z-40">
      <Container className="py-3">
        <div className="pointer-events-auto flex h-14 items-center gap-6 rounded-pill bg-surface py-1.5 pr-1.5 pl-5 text-ink shadow-lift">
          <a
            href="#top"
            aria-label={`${SITE.name} home`}
            className="mr-auto inline-flex min-h-11 shrink-0 items-center"
          >
            <LogoLockup />
          </a>
          <HeaderNav />
          <ButtonLink
            href="#contact"
            className="hidden md:inline-flex lg:min-h-11 lg:px-5 lg:text-sm"
          >
            Contact us
          </ButtonLink>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
