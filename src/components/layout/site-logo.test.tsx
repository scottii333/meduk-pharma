import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SiteLogo } from "./site-logo";

// The test environment does not process SVG imports, and the artwork is not what is under test.
vi.mock("@/components/ui/logo", () => ({ LogoLockup: () => null }));

describe("SiteLogo", () => {
  it("glides to the top on the homepage and drops the section hash", async () => {
    window.history.replaceState(null, "", "/#contact");
    window.matchMedia = vi.fn().mockReturnValue({ matches: false });
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);

    render(<SiteLogo />);
    await userEvent.setup().click(screen.getByRole("link", { name: /home/i }));

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(window.location.hash).toBe("");
  });
});
