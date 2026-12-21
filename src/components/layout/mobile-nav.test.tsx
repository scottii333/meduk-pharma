import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { NAV_LINKS } from "@/content/site";

import { MobileNav } from "./mobile-nav";

describe("MobileNav", () => {
  it("opens the menu, shows every link and closes again", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);
    const trigger = screen.getByRole("button", { name: "Open menu" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    for (const link of NAV_LINKS) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
    }

    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when a menu link is chosen", async () => {
    const user = userEvent.setup();
    render(<MobileNav />);
    const trigger = screen.getByRole("button", { name: "Open menu" });
    await user.click(trigger);

    await user.click(screen.getByRole("link", { name: "Services" }));

    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
