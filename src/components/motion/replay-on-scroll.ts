import { gsap, ScrollTrigger } from "@/lib/gsap";

type Replay = {
  /** Puts an item in its starting state, at once. */
  hide: (item: HTMLElement) => void;
  /** Animates an item in, `delay` seconds after the first of its group. */
  show: (item: HTMLElement, delay: number) => void;
};

// Seconds between items; a big group shares MAX_SPREAD, so the last item never keeps anyone waiting.
const STAGGER = 0.12;
const MAX_SPREAD = 0.8;
// Shares of the screen height. An item plays inside the first pair (the upper line sits just under
// the sticky header) and resets outside the second, so nobody sees it go back to its start.
const PLAY = { top: 0.12, bottom: 0.94 } as const;
const RESET = { top: -0.12, bottom: 1.12 } as const;

/**
 * Plays items, staggered, each time they scroll into view; `data-once` on or around one keeps it after its first play.
 * It reads real screen positions, because a sticky item is not where the page layout puts it.
 */
export function replayOnScroll(items: HTMLElement[], { hide, show }: Replay) {
  const waiting = new Set(items);
  items.forEach(hide);

  const check = (isGoingUp: boolean) => {
    const screen = window.innerHeight;
    const arrived: HTMLElement[] = [];
    const gone: HTMLElement[] = [];

    items.forEach((item) => {
      const { top, bottom, width } = item.getBoundingClientRect();
      if (width === 0) return;
      if (waiting.has(item)) {
        // Without its own starting offset, or an item near the foot of the screen would stay blank.
        const offset = Number(gsap.getProperty(item, "y"));
        if (top - offset < screen * PLAY.bottom && bottom - offset > screen * PLAY.top) {
          arrived.push(item);
        }
      } else if (top > screen * RESET.bottom || bottom < screen * RESET.top) {
        const isKept = item.closest("[data-once]") ?? item.contains(document.activeElement);
        if (!isKept) gone.push(item);
      }
    });

    gone.forEach((item) => {
      waiting.add(item);
      hide(item);
    });
    // Coming from above, the lowest item arrives first.
    if (isGoingUp) arrived.reverse();
    const step = Math.min(STAGGER, MAX_SPREAD / arrived.length);
    arrived.forEach((item, order) => {
      waiting.delete(item);
      show(item, order * step);
    });
  };

  // Keyboard focus must never land on an item that is still waiting, so it shows at once.
  const handleFocus = (event: FocusEvent) => {
    const item = items.find((candidate) => candidate.contains(event.target as Node));
    if (item && waiting.delete(item)) show(item, 0);
  };
  document.addEventListener("focusin", handleFocus);

  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => check(self.direction === -1),
    onRefresh: () => check(false),
  });

  return () => document.removeEventListener("focusin", handleFocus);
}
