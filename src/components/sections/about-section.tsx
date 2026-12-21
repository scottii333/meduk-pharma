import Image from "next/image";

import aboutPhoto from "@/assets/images/about.webp";
import { Reveal } from "@/components/motion/reveal";
import { ScrubText } from "@/components/motion/scrub-text";
import { Container } from "@/components/ui/container";
import { ABOUT } from "@/content/about";

const LABEL = "text-sm font-semibold tracking-widest text-forest-700 uppercase";

/** About: the profile's opening sentence fills in word by word on scroll, then vision and mission. */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sage-100 py-24 lg:py-32">
      <Reveal>
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2
              id="about-title"
              data-reveal="mask"
              className="font-display text-title tracking-display"
            >
              {ABOUT.title}
            </h2>
            <div
              data-reveal
              className="relative aspect-4/5 w-full max-w-xs overflow-hidden rounded-t-full bg-sage-200 lg:max-w-none"
            >
              <Image
                src={aboutPhoto}
                alt={ABOUT.photoAlt}
                fill
                sizes="(min-width: 1024px) 24rem, 20rem"
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col gap-14 lg:col-span-8 lg:gap-20">
            <ScrubText className="font-display text-statement">
              {ABOUT.statement.split(" ").map((word, index) => (
                <span key={`${word}-${index}`} data-word>
                  {word}{" "}
                </span>
              ))}
            </ScrubText>
            <dl className="grid gap-10 border-t border-ink/20 pt-8 md:grid-cols-2 md:gap-12">
              {[ABOUT.vision, ABOUT.mission].map((item) => (
                <div key={item.label} data-reveal>
                  <dt className={LABEL}>{item.label}</dt>
                  <dd className="mt-3 text-lg leading-relaxed text-ink-soft">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
