import { twMerge } from "tailwind-merge";

/** Joins class strings; when two Tailwind classes clash, the later one wins (so overrides from props work). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
