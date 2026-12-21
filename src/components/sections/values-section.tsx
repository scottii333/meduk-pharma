import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { VALUES, VALUES_SECTION } from "@/content/values";

/** Our values: the six words set large, one after another, on a sheet that overlaps the dark section above. */
export function ValuesSection() {
  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="relative -mt-10 rounded-t-sheet bg-paper py-24 lg:py-32"
    >
      <Reveal>
        <Container>
          <h2
            id="values-title"
            data-reveal="mask"
            className="font-display text-title tracking-tight"
          >
            {VALUES_SECTION.title}
          </h2>
          <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 lg:mt-14 lg:gap-x-12 lg:gap-y-5">
            {VALUES.map((value) => (
              <li key={value} data-reveal className="flex items-center gap-4 lg:gap-6">
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full bg-forest-700 lg:size-3.5"
                />
                <span className="font-display text-display">{value}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
