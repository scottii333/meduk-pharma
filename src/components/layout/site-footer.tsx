import Link from "next/link";

import { ArrowUp, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { Container } from "@/components/ui/container";
import { LogoFull } from "@/components/ui/logo";
import { CONTACT, GROUP, NAV_LINKS, SITE } from "@/content/site";
import { currentYear } from "@/lib/year";

const HEADING = "text-base font-semibold text-blue-700";
const LINK =
  "inline-flex min-h-11 items-center font-medium underline-offset-5 transition-colors duration-300 ease-smooth hover:text-blue-700 hover:underline";

/**
 * Light footer, since the logo is drawn for a light ground. Signature move: it ends on a giant
 * wordmark in the logo's own gradient, rising with the scroll and cut by the page's bottom edge.
 */
export async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className="overflow-hidden bg-sky-100 pt-16 text-ink lg:pt-20">
      <Reveal>
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr_1.2fr] lg:gap-12">
            <div data-reveal className="flex flex-col gap-6 sm:col-span-2 lg:col-span-1">
              <LogoFull className="w-32 lg:w-36" />
              <p className="max-w-xs font-display text-2xl leading-snug">{SITE.tagline}.</p>
            </div>
            <nav data-reveal aria-label="Footer" className="flex flex-col">
              <h2 className={HEADING}>Menu</h2>
              <ul className="mt-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={LINK}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div data-reveal className="flex min-w-0 flex-col">
              <h2 className={HEADING}>Contact</h2>
              <a href={`mailto:${CONTACT.email}`} className={`${LINK} mt-2 break-all`}>
                {CONTACT.email}
              </a>
              <p className="text-base text-ink-soft">{CONTACT.country}</p>
            </div>
            <div data-reveal className="flex flex-col">
              <h2 className={HEADING}>Group</h2>
              <a
                href={GROUP.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${LINK} mt-2 gap-1.5`}
              >
                {GROUP.name}
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <div
            data-reveal
            className="mt-12 flex flex-col gap-2 border-t border-sky-200 pt-5 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between"
          >
            <p>
              © {year} {SITE.name}. A member of {GROUP.name}.
            </p>
            <Link href="/#top" className={`${LINK} gap-1.5 text-ink`}>
              Back to top
              <ArrowUp aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </Container>

        {/* The wordmark is cut by the page's bottom edge on purpose; its size follows the screen width. */}
        <ScrollDrift from={45} to={0} end="bottom bottom">
          <svg
            aria-hidden="true"
            viewBox="0 0 640 170"
            className="mx-auto mt-6 block w-full max-w-7xl select-none"
          >
            <defs>
              <linearGradient id="wordmark" x1="0" y1="0" x2="1" y2="0.35">
                <stop offset="0" className="[stop-color:var(--color-blue-600)]" />
                <stop offset="0.45" className="[stop-color:var(--color-navy-800)]" />
                <stop offset="1" className="[stop-color:var(--color-navy-900)]" />
              </linearGradient>
            </defs>
            <text
              x="320"
              y="180"
              textAnchor="middle"
              fontSize="200"
              fontWeight="600"
              letterSpacing="-6"
              fill="url(#wordmark)"
              className="font-display"
            >
              {SITE.shortName}
            </text>
          </svg>
        </ScrollDrift>
      </Reveal>
    </footer>
  );
}
