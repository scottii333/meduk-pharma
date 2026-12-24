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
 * What we do (type B sheet). Signature move: one tall photo cut along the arm of the K, and the next
 * service's photo sweeps in along that same cut; phones swipe the four as cards.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="shape-sharp on-dark relative isolate -mt-10 py-24 text-surface lg:py-28"
    >
      <SheetExpand under="bg-navy-950" />
      <Reveal>
        <Container>
          {/* ServiceStage pins its photo to the right side of this box. */}
          <div className="relative flex flex-col gap-10 lg:min-h-[41rem] lg:justify-between lg:gap-12">
            <div className="flex flex-col gap-4 lg:w-1/2">
              <h2
                id="services-title"
                data-reveal="mask"
                className="font-display text-title tracking-display"
              >
                {SERVICES_SECTION.title}
              </h2>
              <p data-reveal className="max-w-lg font-display text-2xl leading-snug">
                {SERVICES_SECTION.intro}
              </p>
            </div>
            <ServiceCards {...LIST} className="lg:hidden" />
            <ServiceStage {...LIST} className="hidden lg:block" />
            <div data-reveal>
              <ButtonLink href="#contact" variant="signal" hasArrow>
                {SERVICES_SECTION.cta}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
