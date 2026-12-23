import { Reveal } from "@/components/motion/reveal";
import { SheetExpand } from "@/components/motion/sheet-expand";
import { WhyList } from "@/components/sections/why-list";
import { Container } from "@/components/ui/container";
import { WHY } from "@/content/why";

/** Why Meduk. Type B sheet. Signature move: one pinned numeral that turns as the four reasons scroll past it. */
export function WhySection() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="shape-sharp on-dark relative -mt-10 rounded-t-band bg-brand pt-24 pb-12 text-surface lg:pt-32 lg:pb-24"
    >
      <SheetExpand />
      <Container className="flex flex-col gap-12 lg:gap-16">
        <Reveal className="flex flex-col gap-12 lg:gap-16">
          <h2
            id="why-title"
            data-reveal="mask"
            className="font-display text-title tracking-display"
          >
            {WHY.title}
          </h2>
          <WhyList reasons={WHY.reasons} />
        </Reveal>
      </Container>
    </section>
  );
}
