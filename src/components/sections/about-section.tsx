import { Fragment } from "react";

import { CapsuleOpen } from "@/components/motion/capsule-open";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { ABOUT } from "@/content/about";
import { MEDIA } from "@/content/media";

/**
 * About (type A). Signature move: a two-tone capsule, printed with the section title like a real one,
 * pulls apart on scroll and the profile's opening sentence is what was inside.
 */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sky-100 py-24 lg:py-32">
      <Container className="flex flex-col gap-20 lg:gap-28">
        <CapsuleOpen className="relative grid justify-items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div
            data-half="start"
            className="on-dark relative z-10 flex h-40 w-full max-w-72 items-end justify-center rounded-t-pill bg-brand pb-6 text-surface lg:h-80 lg:max-w-none lg:items-center lg:justify-end lg:rounded-l-pill lg:rounded-tr-none lg:pr-8 lg:pb-0"
          >
            <h2
              id="about-title"
              className="font-display text-3xl tracking-display whitespace-nowrap lg:max-xl:text-2xl"
            >
              {ABOUT.title}
            </h2>
          </div>
          <p data-inside className="text-center font-display text-statement text-balance lg:py-4">
            {ABOUT.statement.split(" ").map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span data-word className="inline-block">
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </p>
          <div
            data-half="end"
            className="relative z-10 h-56 w-full max-w-72 overflow-hidden rounded-b-pill bg-sky-200 lg:h-80 lg:max-w-none lg:rounded-r-pill lg:rounded-bl-none"
          >
            <MediaFrame media={MEDIA.about} sizes="(min-width: 1024px) 24rem, 18rem" />
          </div>
        </CapsuleOpen>
        <Reveal>
          <dl className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-24">
            {[ABOUT.vision, ABOUT.mission].map((item) => (
              <div key={item.label} data-reveal>
                <dt className="font-display text-2xl text-blue-700 lg:text-3xl">{item.label}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-ink-soft">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
