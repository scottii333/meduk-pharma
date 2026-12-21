import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { CONTACT_SECTION } from "@/content/contact";
import { CONTACT, GROUP } from "@/content/site";

const TERM = "text-sm font-semibold tracking-widest text-sage-300 uppercase";

/**
 * Contact. Signature move: the email address is set as one oversized line that is the whole row's
 * link, so the primary action is the biggest thing on the dark sheet; the form sits beside two quiet facts.
 */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative -mt-10 rounded-t-sheet bg-forest-950 py-24 text-paper lg:py-32"
    >
      <Reveal>
        <Container className="flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="contact-title"
              data-reveal="mask"
              className="font-display text-title tracking-display"
            >
              {CONTACT_SECTION.title}
            </h2>
            <p data-reveal className="text-base text-sage-300 lg:text-lg">
              {CONTACT_SECTION.intro}
            </p>
          </div>

          <a
            data-reveal
            href={`mailto:${CONTACT.email}`}
            aria-label={`${CONTACT_SECTION.rows.email}: ${CONTACT.email}`}
            className="group flex min-w-0 items-center justify-between gap-4 border-y border-sage-300/25 py-8 transition-colors duration-300 ease-smooth hover:text-signal lg:py-12"
          >
            {/* The size follows the width so the whole address stays on one line from 320px up. */}
            <span className="min-w-0 font-display text-[clamp(1.05rem,5.4vw,3.5rem)] leading-tight tracking-display break-all">
              {CONTACT.email}
            </span>
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-sage-300/40 transition-[background-color,border-color,color,scale] duration-300 ease-smooth group-hover:border-signal group-hover:bg-signal group-hover:text-forest-950 group-active:scale-95 sm:size-11 lg:size-16"
            >
              <ArrowUpRight className="size-5 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:size-7" />
            </span>
          </a>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <dl className="flex flex-col gap-6 lg:col-span-4 lg:self-start">
              <div data-reveal>
                <dt className={TERM}>{CONTACT_SECTION.rows.country}</dt>
                <dd className="mt-1 font-display text-3xl">{CONTACT.country}</dd>
              </div>
              <div data-reveal>
                <dt className={TERM}>{CONTACT_SECTION.group.label}</dt>
                <dd className="mt-1">
                  <a
                    href={GROUP.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-5 transition-colors duration-300 ease-smooth hover:text-signal hover:underline"
                  >
                    {CONTACT_SECTION.group.link}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </dd>
              </div>
            </dl>
            <div
              id="contact-form"
              data-reveal
              className="rounded-t-sheet rounded-b-xl bg-paper p-6 text-ink sm:p-8 lg:col-span-8 lg:p-10"
            >
              <ContactForm />
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
