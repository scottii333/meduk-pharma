import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { CONTACT_SECTION } from "@/content/contact";
import { CONTACT, GROUP } from "@/content/site";

const TERM = "text-sm font-semibold tracking-widest text-sage-300 uppercase";

/** Contact: details on the left, the request form on a paper card on the right, on a dark sheet. */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative -mt-10 rounded-t-sheet bg-forest-950 py-24 text-paper lg:py-32"
    >
      <Reveal>
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2
                id="contact-title"
                data-reveal="mask"
                className="font-display text-title tracking-display"
              >
                {CONTACT_SECTION.title}
              </h2>
              <p data-reveal className="max-w-md text-base text-sage-300 lg:text-lg">
                {CONTACT_SECTION.intro}
              </p>
            </div>
            <dl className="flex flex-col gap-6 border-t border-sage-300/25 pt-6">
              <div data-reveal className="min-w-0">
                <dt className={TERM}>{CONTACT_SECTION.rows.email}</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex min-h-11 items-center font-sans text-xl font-medium break-all underline-offset-6 transition-colors duration-300 ease-smooth hover:text-signal hover:underline lg:text-2xl"
                  >
                    {CONTACT.email}
                  </a>
                </dd>
              </div>
              <div data-reveal>
                <dt className={TERM}>{CONTACT_SECTION.rows.country}</dt>
                <dd className="mt-1 font-sans text-xl font-medium lg:text-2xl">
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
                    className="inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-5 transition-colors duration-300 ease-smooth hover:text-signal hover:underline"
                  >
                    {CONTACT_SECTION.group.link}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div
            id="contact-form"
            data-reveal
            className="rounded-t-sheet rounded-b-xl bg-paper p-6 text-ink sm:p-8 lg:p-10"
          >
            <ContactForm />
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
