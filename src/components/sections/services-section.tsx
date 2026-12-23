import { Reveal } from "@/components/motion/reveal";
import { SheetExpand } from "@/components/motion/sheet-expand";
import { ServiceCards } from "@/components/sections/service-cards";
import { ServiceStage } from "@/components/sections/service-stage";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SERVICES, SERVICES_SECTION } from "@/content/services";

const LIST = {
  label: SERVICES_SECTION.title,
  services: SERVICES,
  href: "#contact-form",
  actionLabel: SERVICES_SECTION.ask,
} as const;

/**
 * What we do. Type B: a rounded sheet over the hero, every part inside square. Signature move: on laptops a pinned sliced stage follows the hovered service; on phones
 * the same four photos swipe as sliced cards.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="shape-sharp on-dark relative -mt-10 rounded-t-band bg-brand py-24 text-surface lg:py-32"
    >
      <SheetExpand />
      <Reveal>
        <Container className="flex flex-col gap-12 lg:gap-16">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-16">
            <h2
              id="services-title"
              data-reveal="mask"
              className="font-display text-title tracking-display lg:col-span-5"
            >
              {SERVICES_SECTION.title}
            </h2>
            <div data-reveal className="flex flex-col items-start gap-5 lg:col-span-7">
              <p className="max-w-md text-base text-sky-300 lg:text-lg">{SERVICES_SECTION.intro}</p>
              <ButtonLink href="#contact" variant="signal" hasArrow>
                {SERVICES_SECTION.cta}
              </ButtonLink>
            </div>
          </div>
          <ServiceCards {...LIST} className="lg:hidden" />
          <ServiceStage {...LIST} className="hidden lg:grid" />
        </Container>
      </Reveal>
    </section>
  );
}
