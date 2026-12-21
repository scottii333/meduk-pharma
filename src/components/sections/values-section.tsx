import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { VALUES, VALUES_SECTION } from "@/content/values";

// The hidden copy only exists for the loop; reduced motion shows one run that wraps.
function ValueRun({ isHidden = false }: { isHidden?: boolean }) {
  return (
    <ul
      aria-label={isHidden ? undefined : VALUES_SECTION.title}
      aria-hidden={isHidden || undefined}
      className={cn(
        "flex shrink-0 items-center motion-reduce:mx-auto motion-reduce:w-full motion-reduce:max-w-site motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-x-8 motion-reduce:gap-y-1 motion-reduce:px-4 motion-reduce:sm:px-6 motion-reduce:lg:px-8",
        isHidden && "motion-reduce:hidden",
      )}
    >
      {VALUES.map((value) => (
        <li key={value} className="flex items-center">
          <span className="px-8 font-display text-display whitespace-nowrap motion-reduce:px-0 lg:px-12 motion-reduce:lg:px-0">
            {value}
          </span>
          <span
            aria-hidden="true"
            className="size-3 rounded-full bg-signal motion-reduce:hidden lg:size-4"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Our values. Signature move: the six words run across a dark full-width band like a ticker; the copy
 * repeats once so the loop never shows a gap. Reduced motion stops it and wraps the words.
 */
export function ValuesSection() {
  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="relative -mt-10 rounded-t-sheet bg-paper pt-24 pb-24 lg:pt-32 lg:pb-32"
    >
      <Reveal>
        <Container>
          <h2
            id="values-title"
            data-reveal="mask"
            className="font-display text-title tracking-display"
          >
            {VALUES_SECTION.title}
          </h2>
        </Container>
      </Reveal>
      <div className="group/band mt-12 overflow-hidden bg-forest-900 py-8 text-paper lg:mt-16 lg:py-12">
        <div className="flex w-max animate-marquee group-hover/band:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          <ValueRun />
          <ValueRun isHidden />
        </div>
      </div>
    </section>
  );
}
