import { describe, expect, it, vi } from "vitest";

import { enquiryMessage, onServiceEnquiry, requestServiceEnquiry } from "./service-enquiry";

describe("service enquiry", () => {
  it("delivers the chosen service to a listener", () => {
    const handler = vi.fn();
    const stop = onServiceEnquiry(handler);
    requestServiceEnquiry("Healthcare Solutions");
    expect(handler).toHaveBeenCalledWith("Healthcare Solutions");
    stop();
  });

  it("stops delivering after the listener is removed", () => {
    const handler = vi.fn();
    onServiceEnquiry(handler)();
    requestServiceEnquiry("Healthcare Solutions");
    expect(handler).not.toHaveBeenCalled();
  });

  it("fills the service into a message template", () => {
    expect(enquiryMessage("Hello, about {service}.", "Consulting")).toBe(
      "Hello, about Consulting.",
    );
  });
});
