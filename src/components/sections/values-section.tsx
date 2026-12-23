import { Reveal } from "@/components/motion/reveal";
import { VelocityTicker } from "@/components/motion/velocity-ticker";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { VALUES, VALUES_SECTION } from "@/content/values";

// The hidden copy only exists for the loop; reduced motion shows one run that wraps.
function ValueRun({
  isHidden = false,
  isMuted = false,
}: {
  isHidden?: boolean;
  isMuted?: boolean;
}) {
  return (
    <ul
      aria-label={isHidden ? undefined : VALUES_SECTION.title}
      aria-hidden={isHidden || undefined}
      className={cn(
        "flex shrink-0 items-center motion-reduce:mx-auto motion-reduce:w-full motion-reduce:max-w-site motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-x-8 motion-reduce:gap-y-1 motion-reduce:px-4 motion-reduce:sm:px-6 motion-reduce:lg:px-8",
        isHidden && "motion-reduce:hidden",
        isMuted && "text-sky-300/55",
      )}
    >
      {VALUES.map((value) => (
        <li key={value} className="flex min-w-0 items-center">
          <span className="px-8 font-display text-display whitespace-nowrap motion-reduce:px-0 motion-reduce:whitespace-normal lg:px-12 motion-reduce:lg:px-0">
            {value}
          </span>
          <span
            aria-hidden="true"
            className="size-3 rounded-chip bg-signal motion-reduce:hidden lg:size-4"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Our values. Type A. Signature move: the six words run across a dark full-width band like a ticker; the copy
 * repeats once so the loop never shows a gap. Reduced motion stops it and wraps the words.
 */
export function ValuesSection() {
  return (
    <section
      id="values"
      aria-labelledby="values-title"
      className="relative bg-paper pt-24 pb-24 lg:pt-32 lg:pb-32"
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
      <VelocityTicker className="on-dark group/band mt-12 overflow-hidden bg-brand py-8 text-surface lg:mt-16 lg:py-12">
        <div className="flex w-max animate-marquee group-hover/band:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          <ValueRun />
          <ValueRun isHidden />
        </div>
        {/* A quieter second line runs the other way; it is decoration only, so it is hidden from readers. */}
        <div
          aria-hidden="true"
          className="mt-4 flex w-max animate-marquee-reverse group-hover/band:[animation-play-state:paused] motion-reduce:hidden lg:mt-6"
        >
          <ValueRun isHidden isMuted />
          <ValueRun isHidden isMuted />
        </div>
      </VelocityTicker>
    </section>
  );
}
