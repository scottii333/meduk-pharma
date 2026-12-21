import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("cn", () => {
  it("drops falsy values", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });

  it("lets a later Tailwind class beat an earlier clashing one", () => {
    expect(cn("px-4 text-sm", "px-6")).toBe("text-sm px-6");
  });
});
