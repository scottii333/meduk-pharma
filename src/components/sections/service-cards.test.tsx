import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { onServiceEnquiry } from "@/lib/service-enquiry";

import { ServiceCards } from "./service-cards";

const IMAGE = { src: "/photo.webp", width: 1152, height: 864 };
const SERVICES = [
  { name: "Healthcare Solutions", media: { image: IMAGE, alt: "A vial" } },
  { name: "Consulting & Advisory", media: { image: IMAGE, alt: "A desk" } },
];

describe("ServiceCards", () => {
  it("links each service to the contact form with an accessible name", () => {
    render(
      <ServiceCards label="What we do" services={SERVICES} href="#form" actionLabel="Ask about" />,
    );
    const link = screen.getByRole("link", { name: /Ask about Healthcare Solutions/ });
    expect(link).toHaveAttribute("href", "#form");
  });

  it("tells the contact form which service was picked", async () => {
    const user = userEvent.setup();
    const handler = vi.fn();
    const stop = onServiceEnquiry(handler);
    render(
      <ServiceCards label="What we do" services={SERVICES} href="#form" actionLabel="Ask about" />,
    );

    await user.click(screen.getByRole("link", { name: /Consulting & Advisory/ }));

    expect(handler).toHaveBeenCalledWith("Consulting & Advisory");
    stop();
  });
});
