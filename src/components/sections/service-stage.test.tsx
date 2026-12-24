import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { onServiceEnquiry } from "@/lib/service-enquiry";

import { ServiceStage } from "./service-stage";

const IMAGE = { src: "/photo.webp", width: 1152, height: 864 };
const SERVICES = [
  { name: "Healthcare Solutions", media: { image: IMAGE, alt: "A vial" } },
  { name: "Consulting & Advisory", media: { image: IMAGE, alt: "A desk" } },
];

function renderStage() {
  render(
    <ServiceStage label="What we do" services={SERVICES} href="#form" actionLabel="Ask about" />,
  );
}

describe("ServiceStage", () => {
  it("links each service to the contact form with an accessible name", () => {
    renderStage();
    const link = screen.getByRole("link", { name: /Ask about Healthcare Solutions/ });
    expect(link).toHaveAttribute("href", "#form");
  });

  it("highlights the service the keyboard is on", async () => {
    const user = userEvent.setup();
    renderStage();
    const second = screen.getByRole("link", { name: /Consulting & Advisory/ });
    expect(second).toHaveAttribute("data-active", "false");

    await user.tab();
    await user.tab();

    expect(second).toHaveFocus();
    expect(second).toHaveAttribute("data-active", "true");
  });

  it("tells the contact form which service was picked", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    const stop = onServiceEnquiry(handler);
    renderStage();

    await user.click(screen.getByRole("link", { name: /Consulting & Advisory/ }));

    expect(handler).toHaveBeenCalledWith("Consulting & Advisory");
    stop();
  });
});
