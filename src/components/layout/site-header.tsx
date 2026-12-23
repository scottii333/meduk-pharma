import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LogoLockup } from "@/components/ui/logo";
import { SITE } from "@/content/site";

import { HeaderNav } from "./header-nav";
import { MobileNav } from "./mobile-nav";

/**
 * Type A header: a square, full-width white bar, so the full-colour logo always sits on the light
 * ground it was drawn for. It is exactly 5rem tall, the offset the hero is pulled up by.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-surface text-ink">
      <Container className="flex h-20 items-center gap-6">
        <Link
          href="/"
          aria-label={`${SITE.name} home`}
          className="mr-auto inline-flex min-h-11 shrink-0 items-center"
        >
          <LogoLockup />
        </Link>
        <HeaderNav />
        <ButtonLink
          href="/#contact"
          className="hidden md:inline-flex lg:min-h-11 lg:px-5 lg:text-sm"
        >
          Contact us
        </ButtonLink>
        <MobileNav />
      </Container>
      {/* The logo's gradient as the header's edge; it also fills as the page scrolls. */}
      <span
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-brand-edge"
      />
    </header>
  );
}
