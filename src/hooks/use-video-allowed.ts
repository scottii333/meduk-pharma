import { useSyncExternalStore } from "react";

const QUERIES = ["(prefers-reduced-motion: reduce)", "(prefers-reduced-data: reduce)"] as const;

type SaveDataNavigator = Navigator & { connection?: { saveData?: boolean } };

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

function getSnapshot() {
  const saveData = (navigator as SaveDataNavigator).connection?.saveData === true;
  return !saveData && QUERIES.every((query) => !window.matchMedia(query).matches);
}

/** True when decorative video may load and play: no reduced motion, no reduced data, no Save-Data. */
export function useVideoAllowed() {
  // The server never plays video, so the first paint is always the poster photo.
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
