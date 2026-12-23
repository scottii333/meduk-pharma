import { HeroParallax } from "@/components/motion/hero-parallax";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { HERO } from "@/content/home";
import { MEDIA } from "@/content/media";

/**
 * Type A (square edges, round parts). The loop video fills the screen under the logo's gradient, with
 * the plain headline on top. Phones start from the gradient alone and fade the video in, so the
 * headline stays the first thing painted. HeroParallax drifts the video on scroll; copy never moves.
 */
export function HeroSection() {
  return (
    // Pulled up under the transparent sticky header (5rem).
    <section
      id="top"
      aria-labelledby="hero-title"
      className="on-dark -mt-20 bg-navy-950 text-surface"
    >
      <HeroParallax className="relative isolate flex min-h-svh flex-col overflow-hidden pt-20 pb-10 lg:h-svh">
        <div data-photo className="absolute inset-0 -z-20 animate-photo-settle">
          <MediaFrame
            media={MEDIA.hero}
            sizes="100vw"
            isHero
            className="object-[72%_center]"
            isPosterHiddenOnPhone
          />
        </div>
        {/* The logo's gradient over the video: strong behind the copy, lighter where the video shows. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-brand opacity-65 md:opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/75 via-navy-950/35 to-navy-950/5"
        />
        <div
          data-shade
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-navy-950 opacity-0"
        />
        <Container className="flex min-h-0 flex-1 items-center py-8 lg:py-10">
          <div className="flex max-w-2xl flex-col gap-6 lg:max-w-3xl">
            <h1 id="hero-title" className="font-display text-display tracking-display">
              {HERO.headline} <em className="text-signal not-italic">{HERO.headlineEmphasis}</em>
            </h1>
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
        <Container className="hidden md:block">
          <div className="flex items-center gap-10 border-t border-sky-300/30 py-6 text-sm text-sky-100">
            {HERO.facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
            <span className="ml-auto flex items-center gap-3 font-semibold text-surface">
              {HERO.scroll}
              <span aria-hidden="true" className="h-px w-12 bg-surface/60" />
            </span>
          </div>
        </Container>
      </HeroParallax>
    </section>
  );
}
