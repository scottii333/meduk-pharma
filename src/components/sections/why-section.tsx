import { Reveal } from "@/components/motion/reveal";
import { SheetExpand } from "@/components/motion/sheet-expand";
import { SliceLines } from "@/components/motion/slice-lines";
import { Container } from "@/components/ui/container";
import { WHY } from "@/content/why";

/**
 * Why Meduk (type B sheet, type only). Signature move: each reason is one oversized line cut by the
 * K's diagonal, and its two halves slide together as it scrolls into place.
 */
export function WhySection() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="shape-sharp on-dark relative isolate -mt-10 py-24 text-surface lg:py-32"
    >
      <SheetExpand under="bg-sky-100" />
      <Container className="grid gap-10 xl:grid-cols-12 xl:gap-16">
        <Reveal className="xl:col-span-3">
          <h2
            id="why-title"
            data-reveal="mask"
            className="font-display text-title tracking-display xl:sticky xl:top-32"
          >
            {WHY.title}
          </h2>
        </Reveal>
        <SliceLines className="xl:col-span-9">
          {WHY.reasons.map((reason) => (
            <li
              key={reason.title}
              data-row
              className="relative flex flex-col gap-3 py-8 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6 lg:py-10"
            >
              <span
                aria-hidden="true"
                data-rule
                className="absolute inset-x-0 top-0 h-px origin-left bg-sky-300/30"
              />
              <h3 className="min-w-0 font-display text-display tracking-display">
                <span data-slice className="relative block w-fit">
                  <span className="block">{reason.title}</span>
                </span>
              </h3>
              <p data-fact className="shrink-0 text-base text-sky-100 lg:w-64 lg:text-lg">
                {reason.fact}
              </p>
            </li>
          ))}
        </SliceLines>
      </Container>
    </section>
  );
}
