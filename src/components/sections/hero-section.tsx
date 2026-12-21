import { HeroParallax } from "@/components/motion/hero-parallax";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { HERO } from "@/content/home";
import { MEDIA } from "@/content/media";

/**
 * Full-screen photo on deep forest: the plain headline sits bottom left over the photo's empty side,
 * the capsules on the right. HeroParallax drifts the photo on scroll; copy, buttons and facts never move.
 */
export function HeroSection() {
  return (
    // Pulled up under the transparent sticky header (5rem).
    <section id="top" aria-labelledby="hero-title" className="-mt-20">
      <HeroParallax className="relative isolate h-svh min-h-144 overflow-hidden bg-forest-950 text-paper">
        <div data-photo className="absolute inset-0 -z-20 animate-photo-settle">
          <MediaFrame
            media={MEDIA.hero}
            sizes="100vw"
            isHero
            className="object-[78%_center] md:object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-forest-950 via-forest-950/55 to-forest-950/10 lg:bg-linear-to-r lg:from-forest-950/85 lg:via-forest-950/35 lg:to-transparent"
        />
        <Container className="relative flex h-full flex-col pt-20">
          <div className="flex min-h-0 flex-1 flex-col justify-end">
            <div className="flex max-w-3xl flex-col gap-4">
              <h1 id="hero-title" className="font-display text-display tracking-display">
                {HERO.headline} <em>{HERO.headlineEmphasis}</em>
              </h1>
              <p className="text-base text-sage-200 lg:text-lg">
                {HERO.location} {HERO.group}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 pb-8 lg:mt-8 lg:pb-12">
              <ButtonLink href="#contact" variant="signal">
                {HERO.contactCta}
              </ButtonLink>
              <ButtonLink href="#services" variant="ghost">
                {HERO.servicesCta}
              </ButtonLink>
            </div>
          </div>
          <div className="relative hidden items-center gap-10 border-t border-sage-300/25 py-6 text-sm text-sage-200 md:flex">
            {HERO.facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
            <span className="ml-auto flex items-center gap-3 font-semibold text-paper">
              {HERO.scroll}
              <span aria-hidden="true" className="h-px w-12 bg-paper/60" />
            </span>
          </div>
        </Container>
      </HeroParallax>
    </section>
  );
}
