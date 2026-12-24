import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SheetExpand } from "@/components/motion/sheet-expand";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { CONTACT_FORM, CONTACT_SECTION } from "@/content/contact";
import { SERVICES } from "@/content/services";
import { CONTACT, GROUP } from "@/content/site";

const TERM = "text-base text-sky-100";
const INTERESTS = [...SERVICES.map((service) => service.name), CONTACT_FORM.otherInterest];

/**
 * Contact (type B sheet). Signature move: the oversized email address stays pinned beside the form, so
 * the short way to reach us is always on screen; the white form panel has the K's cut in its corner.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="shape-sharp on-dark relative isolate -mt-10 py-24 text-surface lg:py-28"
    >
      <SheetExpand under="bg-paper" />
      <Reveal>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-10 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <div className="flex flex-col gap-3">
              <h2
                id="contact-title"
                data-reveal="mask"
                className="font-display text-title tracking-display"
              >
                {CONTACT_SECTION.title}
              </h2>
              <p data-reveal className="font-display text-2xl leading-snug">
                {CONTACT_SECTION.intro}
              </p>
            </div>
            <a
              data-reveal
              href={`mailto:${CONTACT.email}`}
              aria-label={`${CONTACT_SECTION.rows.email}: ${CONTACT.email}`}
              className="group relative flex min-h-16 min-w-0 items-center justify-between gap-3 pb-4 transition-colors duration-300 ease-smooth hover:text-signal"
            >
              {/* The size follows the width, so the whole address stays on one line from 320px up. */}
              <span className="min-w-0 font-display text-[clamp(1.25rem,6.6vw,3rem)] leading-tight tracking-display whitespace-nowrap lg:text-[clamp(1.7rem,2.5vw,2.25rem)]">
                {CONTACT.email}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 shrink-0 transition-transform duration-300 ease-smooth group-hover:translate-x-1 group-hover:-translate-y-1 lg:size-8"
              />
              {/* A bright line draws over the quiet one on hover and focus. */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-sky-300/50" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-signal transition-[scale] duration-500 ease-smooth group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-[auto_1fr] xl:gap-10">
              <div data-reveal>
                <dt className={TERM}>{CONTACT_SECTION.rows.country}</dt>
                <dd className="mt-1 flex min-h-11 items-center font-display text-xl">
                  {CONTACT.country}
                </dd>
              </div>
              <div data-reveal>
                <dt className={TERM}>{CONTACT_SECTION.group.label}</dt>
                <dd className="mt-1">
                  <a
                    href={GROUP.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-display text-xl underline-offset-5 transition-colors duration-300 ease-smooth hover:text-signal hover:underline"
                  >
                    {GROUP.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          {/* The scroll target stays still: a link that lands on a rising box ends up under the header. */}
          <div id="contact-form" className="min-w-0 lg:col-span-7">
            {/* Once only: a form must not leave and return while someone is filling it in. */}
            <div data-once className="on-light relative isolate p-6 pt-10 text-ink sm:p-8 lg:p-10">
              {/* Only this layer moves and is cut, so the fields keep their focus rings and their own entrance. */}
              <span
                aria-hidden="true"
                data-reveal
                className="absolute inset-0 -z-10 bg-surface slice-tr"
              />
              <ContactForm interests={INTERESTS} />
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
