"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

import { LogoLockup } from "@/components/ui/logo";
import { SITE } from "@/content/site";

/**
 * The header logo. On the homepage it glides back up to the hero, because the router ignores a link
 * to the page you are on; from any other page it goes home.
 */
export function SiteLogo() {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (window.location.pathname !== "/") return;
    event.preventDefault();
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: isReduced ? "auto" : "smooth" });
    window.history.replaceState(null, "", "/");
  }

  return (
    <Link
      href="/"
      aria-label={`${SITE.name} home`}
      onClick={handleClick}
      className="mr-auto inline-flex min-h-11 shrink-0 items-center"
    >
      <LogoLockup />
    </Link>
  );
}
