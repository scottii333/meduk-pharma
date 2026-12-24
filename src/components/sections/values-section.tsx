import { CapSlide } from "@/components/motion/cap-slide";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { VALUES, VALUES_SECTION } from "@/content/values";
import { cn } from "@/lib/cn";

/**
 * Our values (type A). Signature move: six two-tone capsules, each as wide as its word asks for, fill
 * the container like a blister pack; their caps slide across and leave the word behind.
 */
export function ValuesSection() {
  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="relative bg-paper pt-24 pb-32 lg:pt-32 lg:pb-40"
    >
      <Container className="flex flex-col gap-10 lg:gap-14">
        <Reveal>
          <h2
            id="values-title"
            data-reveal="mask"
            className="font-display text-title tracking-display"
          >
            {VALUES_SECTION.title}
          </h2>
        </Reveal>
        <CapSlide className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:gap-4">
          {VALUES.map((value, index) => {
            const isEndCap = index % 2 === 1;
            return (
              <li
                key={value}
                data-capsule
                className={cn(
                  "relative flex h-24 min-w-0 items-center overflow-hidden rounded-pill bg-sky-200 sm:grow sm:basis-[44%] lg:h-36 xl:basis-auto",
                  isEndCap ? "pr-24 pl-8 lg:pr-28 lg:pl-9" : "pr-8 pl-24 lg:pr-9 lg:pl-28",
                )}
              >
                <span
                  data-word
                  className={cn(
                    "min-w-0 flex-1 font-display text-2xl leading-tight lg:text-4xl",
                    isEndCap ? "text-left" : "text-right",
                  )}
                >
                  {value}
                </span>
                <span
                  aria-hidden="true"
                  data-cap={isEndCap ? "end" : "start"}
                  className={cn(
                    "absolute inset-y-0 w-20 bg-brand-button lg:w-22",
                    isEndCap ? "right-0 rounded-r-pill" : "left-0 rounded-l-pill",
                  )}
                />
              </li>
            );
          })}
        </CapSlide>
      </Container>
    </section>
  );
}
