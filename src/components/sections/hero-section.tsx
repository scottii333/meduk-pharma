import { HeroParallax } from "@/components/motion/hero-parallax";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { HERO } from "@/content/home";
import { MEDIA } from "@/content/media";

/**
 * Hero (type A). Signature move: the loop video owns the upper screen and all copy sits at its foot;
 * phones start from the gradient alone, so the headline stays the first thing painted.
 */
export function HeroSection() {
  return (
    // Pulled up under the sticky header (5rem).
    <section
      id="top"
      aria-labelledby="hero-title"
      className="on-dark -mt-20 bg-navy-950 text-surface"
    >
      <HeroParallax className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-28 pb-18 lg:h-svh">
        <div data-photo className="absolute inset-0 -z-20 animate-photo-settle">
          <MediaFrame
            media={MEDIA.hero}
            sizes="100vw"
            isHero
            className="object-[72%_center]"
            isPosterHiddenOnPhone
          />
        </div>
        {/* The logo's gradient tints the video; the shade under it grows towards the copy. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-brand opacity-60 md:opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950 via-navy-950/70 via-40% to-navy-950/0"
        />
        <div
          data-shade
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-navy-950 opacity-0"
        />
        <Container className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1
            id="hero-title"
            className="font-display text-display tracking-display lg:col-span-7 xl:col-span-8"
          >
            {HERO.headline} <em className="text-signal not-italic">{HERO.headlineEmphasis}</em>
          </h1>
          <div className="flex flex-col gap-6 lg:col-span-5 xl:col-span-4">
            <p className="text-base text-sky-100 lg:text-lg">
              {HERO.location} {HERO.group}
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#contact" variant="signal">
                {HERO.contactCta}
              </ButtonLink>
              <ButtonLink href="#services" variant="ghost">
                {HERO.servicesCta}
              </ButtonLink>
            </div>
          </div>
        </Container>
        <Container className="mt-10 hidden md:block">
          <ul className="grid grid-cols-3 gap-8 border-t border-sky-300/30 pt-5 text-sm text-sky-100">
            {HERO.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </Container>
      </HeroParallax>
    </section>
  );
}
