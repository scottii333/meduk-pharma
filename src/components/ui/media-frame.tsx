import Image from "next/image";

import { LoopVideo } from "@/components/motion/loop-video";
import type { Media } from "@/content/media";
import { cn } from "@/lib/cn";

type MediaFrameProps = {
  media: Media;
  sizes: string;
  /** The page's LCP photo: preloaded, and its video is fetched early. */
  isHero?: boolean;
  /** Phones show the brand gradient until the video is ready, so the headline stays the first paint. */
  isPosterHiddenOnPhone?: boolean;
  className?: string;
};

/** A photo that fills its parent, with the optional looping video laid over it. */
export function MediaFrame({
  media,
  sizes,
  isHero = false,
  isPosterHiddenOnPhone = false,
  className,
}: MediaFrameProps) {
  return (
    <>
      <Image
        src={media.image}
        alt={media.alt}
        fill
        sizes={sizes}
        preload={isHero}
        className={cn("object-cover", isPosterHiddenOnPhone && "max-md:hidden", className)}
      />
      {media.video ? <LoopVideo src={media.video} isEager={isHero} className={className} /> : null}
    </>
  );
}
