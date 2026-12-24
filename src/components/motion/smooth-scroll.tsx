"use client";

import { useEffect } from "react";

/** Turns on gliding in-page links once the page has loaded, so a link opened with a #hash lands first. */
export function SmoothScroll() {
  useEffect(() => {
    const enable = () => document.documentElement.setAttribute("data-smooth", "");
    if (document.readyState === "complete") return enable();
    window.addEventListener("load", enable, { once: true });
    return () => window.removeEventListener("load", enable);
  }, []);

  return null;
}
