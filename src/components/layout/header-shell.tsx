"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const EDGE_TOLERANCE = 8;

type HeaderShellProps = {
  children: ReactNode;
};

/** Sticky header: see-through over the hero, solid paper once the hero has scrolled away, so no section shows through it. */
export function HeaderShell({ children }: HeaderShellProps) {
  const ref = useRef<HTMLElement>(null);
  const [isSolid, setIsSolid] = useState(false);

  useEffect(() => {
    const header = ref.current;
    const hero = document.getElementById("top");
    if (!header || !hero) return;
    // The hero counts as gone once its bottom edge is within a few px of the header's bottom edge.
    const observer = new IntersectionObserver(([entry]) => setIsSolid(!entry?.isIntersecting), {
      rootMargin: `-${header.offsetHeight + EDGE_TOLERANCE}px 0px 0px 0px`,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={ref}
      data-solid={isSolid}
      // The hairline under the solid header is a shadow so the header's height never changes.
      className="group/header sticky top-0 z-40 text-paper transition-[background-color,color,box-shadow] duration-300 ease-smooth data-[solid=true]:bg-paper data-[solid=true]:text-ink data-[solid=true]:shadow-[0_1px_0_var(--color-sage-200)]"
    >
      {children}
    </header>
  );
}
