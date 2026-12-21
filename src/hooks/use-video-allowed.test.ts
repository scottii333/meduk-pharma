import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useVideoAllowed } from "./use-video-allowed";

const original = window.matchMedia;

function mockMatches(matches: boolean) {
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

afterEach(() => {
  window.matchMedia = original;
});

describe("useVideoAllowed", () => {
  it("allows video when the visitor asked for nothing less", () => {
    mockMatches(false);
    expect(renderHook(() => useVideoAllowed()).result.current).toBe(true);
  });

  it("keeps the photo when reduced motion or reduced data is on", () => {
    mockMatches(true);
    expect(renderHook(() => useVideoAllowed()).result.current).toBe(false);
  });
});
