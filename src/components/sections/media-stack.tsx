import { MediaFrame } from "@/components/ui/media-frame";
import type { Media } from "@/content/media";
import { cn } from "@/lib/cn";

type MediaStackProps = {
  items: readonly Media[];
  active: number;
  sizes: string;
};

/** Photos stacked in one frame: each one up to `active` is wiped up over the one before it. */
export function MediaStack({ items, active, sizes }: MediaStackProps) {
  return items.map((media, index) => (
    <div
      key={media.alt}
      className={cn(
        "absolute inset-0 transition-[clip-path,scale] duration-900 ease-smooth",
        index <= active ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]",
        index === active ? "scale-100" : "scale-110",
      )}
    >
      <MediaFrame media={media} sizes={sizes} />
    </div>
  ));
}
