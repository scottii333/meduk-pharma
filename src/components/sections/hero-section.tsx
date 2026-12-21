import { HeroOrbit } from "@/components/motion/hero-orbit";
import { HeroArt } from "@/components/sections/hero-art";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { HERO } from "@/content/home";

/**
 * Deep forest screen: the plain headline at the bottom left, the drawn arch rising on the right. On
 * scroll HeroOrbit pins the hero and turns the rings; the copy, buttons and fact strip never animate.
 */
export function HeroSection() {
  return (
    // Pulled up under the transparent sticky header (5rem).
    <section id="top" aria-labelledby="hero-title" className="-mt-20">
      <HeroOrbit className="relative isolate h-svh min-h-144 overflow-hidden bg-forest-950 text-paper">
        <Container className="relative flex h-full flex-col pt-20">
          {/* Phones: art above the copy. Laptops: copy bottom left, art on the right, standing on the fact strip's line. */}
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row lg:items-stretch lg:justify-between">
            <div className="flex min-h-0 flex-1 justify-center py-5 lg:order-2 lg:w-[46%] lg:flex-none lg:items-end lg:justify-end lg:pt-6 lg:pb-0">
              <HeroArt className="h-full max-w-full animate-art-rise" />
            </div>
            <div className="lg:order-1 lg:max-w-[52%] lg:self-end">
              <div className="flex flex-col gap-4">
                <h1 id="hero-title" className="font-display text-display tracking-tight">
                  {HERO.headline} <em>{HERO.headlineEmphasis}</em>
                </h1>
                <p className="text-base text-sage-300 lg:text-lg">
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
          </div>
          <div className="relative hidden items-center gap-10 border-t border-sage-300/25 py-6 text-sm text-sage-300 md:flex">
            {HERO.facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
            <span className="ml-auto flex items-center gap-3 font-semibold text-paper">
              {HERO.scroll}
              <span aria-hidden="true" className="h-px w-12 bg-paper/60" />
            </span>
          </div>
        </Container>
      </HeroOrbit>
    </section>
  );
}
