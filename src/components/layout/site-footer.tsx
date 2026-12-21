import { ArrowUp, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { MedukMark } from "@/components/ui/meduk-mark";
import { CONTACT, GROUP, NAV_LINKS, SITE } from "@/content/site";

const HEADING = "text-sm font-semibold tracking-widest text-sage-300 uppercase";
const LINK =
  "inline-flex min-h-11 items-center font-medium underline-offset-5 transition-colors duration-300 ease-smooth hover:text-signal hover:underline";

/** Dark footer: brand, menu, contact and group columns, ending on a giant wordmark cut by the page edge. */
export function SiteFooter() {
  // Read at build time: the site is exported as static HTML, so the year updates on each rebuild.
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-forest-950 pt-4 text-paper">
      <Reveal>
        <Container>
          <div className="border-t border-sage-300/20 pt-16 lg:pt-20">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr] lg:gap-12">
              <div data-reveal className="flex flex-col gap-4">
                <MedukMark />
                <p className="max-w-64 text-base text-sage-300">{SITE.tagline}.</p>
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
                <p className="text-base text-sage-300">{CONTACT.country}</p>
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

            <div className="mt-12 flex flex-col gap-2 border-t border-sage-300/20 pt-5 text-sm text-sage-300 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {year} {SITE.name}. A member of {GROUP.name}.
              </p>
              <a href="#top" className={`${LINK} gap-1.5 text-paper`}>
                Back to top
                <ArrowUp aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </Container>

        {/* The wordmark is cut by the page's bottom edge on purpose; its size follows the screen width. */}
        <svg
          data-reveal
          aria-hidden="true"
          viewBox="0 0 760 190"
          className="mx-auto mt-6 block w-full max-w-7xl select-none"
        >
          <text
            x="380"
            y="204"
            textAnchor="middle"
            fontSize="232"
            className="fill-forest-900 font-display"
          >
            {SITE.shortName}
          </text>
        </svg>
      </Reveal>
    </footer>
  );
}
