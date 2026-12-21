import { Reveal } from "@/components/motion/reveal";
import { ServiceCards } from "@/components/sections/service-cards";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SERVICES, SERVICES_SECTION } from "@/content/services";

/** What we do: the title stays pinned on laptops while the four service photo cards scroll past. */
export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-paper py-24 lg:py-32">
      <Reveal>
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2
              id="services-title"
              data-reveal="mask"
              className="font-display text-title tracking-display"
            >
              {SERVICES_SECTION.title}
            </h2>
            <p data-reveal className="max-w-md text-base text-ink-soft lg:text-lg">
              {SERVICES_SECTION.intro}
            </p>
            <div data-reveal className="mt-2">
              <ButtonLink href="#contact" variant="outline" hasArrow>
                {SERVICES_SECTION.cta}
              </ButtonLink>
            </div>
          </div>
          <ServiceCards
            label={SERVICES_SECTION.title}
            services={SERVICES}
            href="#contact-form"
            actionLabel={SERVICES_SECTION.ask}
            className="lg:col-span-7"
          />
        </Container>
      </Reveal>
    </section>
  );
}
