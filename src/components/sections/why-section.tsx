import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { WHY } from "@/content/why";

// Each card sticks a little lower than the one before, so the cards stack like sheets and the
// rounded top of every earlier card stays visible. Pure CSS: nothing to hide or wait for.
const STICK = ["top-20", "top-24", "top-28", "top-32"] as const;
const TONE = [
  "bg-forest-900 text-paper",
  "bg-forest-800 text-paper",
  "bg-forest-700 text-paper",
  "bg-signal text-ink",
] as const;

/** Why Meduk: the four reasons as sheets that stack up while scrolling. */
export function WhySection() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative bg-forest-950 pt-24 text-paper lg:pt-32"
    >
      <Reveal>
        <Container>
          <h2
            id="why-title"
            data-reveal="mask"
            className="font-display text-title tracking-display"
          >
            {WHY.title}
          </h2>
        </Container>
      </Reveal>
      <Container className="pt-10 pb-24 lg:pt-14 lg:pb-32">
        <ol className="flex flex-col gap-6">
          {WHY.reasons.map((reason, index) => (
            <li key={reason.title} className={`sticky ${STICK[index]}`}>
              <div
                className={`flex min-h-72 flex-col justify-between gap-10 rounded-t-sheet px-6 pt-8 pb-8 lg:min-h-80 lg:flex-row lg:items-end lg:px-12 lg:pt-12 lg:pb-12 ${TONE[index]}`}
              >
                <span
                  aria-hidden="true"
                  className="font-display text-8xl leading-none italic lg:text-9xl"
                >
                  0{index + 1}
                </span>
                <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
                  <h3 className="font-display text-title tracking-display">{reason.title}</h3>
                  <p className="rounded-full border border-current/40 px-4 py-2 text-sm font-medium">
                    {reason.fact}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
