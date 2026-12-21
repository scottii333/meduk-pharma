import { cn } from "@/lib/cn";

type ShapeProps = { x: number; y: number; angle: number };

/** A two-tone capsule centred on its own origin, so it can be placed and turned anywhere. */
function Capsule({ x, y, angle }: ShapeProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M-22 0a9 9 0 0 1 9-9h13v18h-13a9 9 0 0 1-9-9Z" className="fill-signal" />
      <path d="M0-9h13a9 9 0 0 1 0 18H0Z" className="fill-paper" />
    </g>
  );
}

type HeroArtProps = { className?: string };

/**
 * The hero picture, drawn instead of photographed: an apothecary arch holding a dose disc, with two
 * rings of capsules and tablets that HeroOrbit turns on scroll. Decorative, so hidden from screen readers.
 */
export function HeroArt({ className }: HeroArtProps) {
  return (
    <svg
      data-arch
      aria-hidden="true"
      viewBox="0 0 400 480"
      fill="none"
      className={cn("aspect-5/6 overflow-visible", className)}
    >
      <path d="M20 480V200a180 180 0 0 1 360 0v280Z" className="fill-forest-900" />
      <path
        d="M44 480V200a156 156 0 0 1 312 0v280"
        className="stroke-signal/30"
        strokeWidth="1.5"
      />
      <g data-orbit="outer">
        <circle
          cx="200"
          cy="210"
          r="150"
          className="stroke-paper/30"
          strokeWidth="1"
          strokeDasharray="2 9"
        />
        <Capsule x={323} y={124} angle={55} />
        <circle cx="77" cy="296" r="9" className="fill-paper" />
        <path
          d="M149 60v18M140 69h18"
          className="stroke-signal"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g data-orbit="inner">
        <circle cx="200" cy="210" r="105" className="stroke-paper/20" strokeWidth="1" />
        <Capsule x={299} y={246} angle={110} />
        <circle cx="101" cy="174" r="6" className="fill-signal" />
      </g>
      <circle cx="200" cy="210" r="62" className="fill-signal" />
      <path
        d="M200 188v44M178 210h44"
        className="stroke-forest-900"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M44 428h312M44 446h312M44 464h312" className="stroke-paper/15" strokeWidth="1" />
    </svg>
  );
}
