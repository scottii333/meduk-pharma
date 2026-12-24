import { MediaFrame } from "@/components/ui/media-frame";
import type { Media } from "@/content/media";
import { cn } from "@/lib/cn";

type MediaStackProps = {
  items: readonly Media[];
  active: number;
  sizes: string;
};

// Both shapes lean the same way, so the edge keeps the angle of the K's arm while it sweeps across.
const SHOWN = "[clip-path:polygon(24%_0,124%_0,124%_100%,0_100%)]";
const WAITING = "[clip-path:polygon(124%_0,124%_0,124%_100%,100%_100%)]";

/** Photos stacked in one sliced frame: each one up to `active` is swept in over the one before it. */
export function MediaStack({ items, active, sizes }: MediaStackProps) {
  return items.map((media, index) => (
    <div
      key={media.alt}
      className={cn(
        "absolute inset-0 overflow-hidden transition-[clip-path] duration-900 ease-smooth",
        index <= active ? SHOWN : WAITING,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 transition-[scale] duration-900 ease-smooth",
          index === active ? "scale-100" : "scale-110",
        )}
      >
        <MediaFrame media={media} sizes={sizes} />
      </div>
    </div>
  ));
}
