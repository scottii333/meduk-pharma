import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { ScrubText } from "@/components/motion/scrub-text";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { ABOUT } from "@/content/about";
import { MEDIA } from "@/content/media";

const LABEL = "text-sm font-semibold tracking-widest text-blue-700 uppercase";

/** About. Type A: the profile's opening sentence fills in word by word on scroll, then vision and mission. */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sky-100 py-24 lg:py-32">
      <Reveal>
        <Container className="grid gap-10 md:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 md:sticky md:top-28 md:col-span-5 md:self-start lg:col-span-4">
            <h2
              id="about-title"
              data-reveal="mask"
              className="font-display text-title tracking-display"
            >
              {ABOUT.title}
            </h2>
            <div
              data-reveal="image"
              className="relative aspect-4/5 w-full max-w-xs overflow-hidden rounded-b-full bg-sky-200 md:max-w-none"
            >
              <ScrollDrift from={-6} to={6} scale={1.15} className="absolute inset-0">
                <MediaFrame media={MEDIA.about} sizes="(min-width: 1024px) 24rem, 20rem" />
              </ScrollDrift>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-14 md:col-span-7 lg:col-span-8 lg:gap-20">
            <ScrubText className="font-display text-statement">
              {ABOUT.statement.split(" ").map((word, index) => (
                <span key={`${word}-${index}`} data-word>
                  {word}{" "}
                </span>
              ))}
            </ScrubText>
            <div className="relative pt-8">
              <span
                aria-hidden="true"
                data-reveal="line"
                className="absolute inset-x-0 top-0 h-px origin-left bg-ink/20"
              />
              <dl className="grid gap-10 lg:grid-cols-2 lg:gap-12">
                {[ABOUT.vision, ABOUT.mission].map((item) => (
                  <div key={item.label} data-reveal>
                    <dt className={LABEL}>{item.label}</dt>
                    <dd className="mt-3 text-lg leading-relaxed text-ink-soft">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
