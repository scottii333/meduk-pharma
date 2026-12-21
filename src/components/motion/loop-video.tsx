"use client";

import { useEffect, useRef, useState } from "react";

import { useVideoAllowed } from "@/hooks/use-video-allowed";
import { cn } from "@/lib/cn";

type LoopVideoProps = {
  src: string;
  /** Hero only: fetch the clip's first frames at once instead of when it scrolls near. */
  isEager?: boolean;
  className?: string;
};

/**
 * Decorative muted loop laid over its poster photo. It is only added to the page when motion and data
 * allow, plays while on screen, and fades in once a frame is ready, so the photo is never replaced by a blank.
 */
export function LoopVideo({ src, isEager = false, className }: LoopVideoProps) {
  const isAllowed = useVideoAllowed();
  const ref = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [isAllowed]);

  if (!isAllowed) return null;

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      preload={isEager ? "metadata" : "none"}
      onCanPlay={() => setIsReady(true)}
      className={cn(
        "absolute inset-0 size-full object-cover transition-opacity duration-1000 ease-smooth",
        isReady ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
