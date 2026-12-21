import { describe, expect, it } from "vitest";

import { buildMailto } from "./contact-links";

const DRAFT = {
  name: "Sam Reid",
  company: "Northgate Pharmacy",
  email: "sam@northgate.example",
  message: "We need a wholesale quote.",
};

describe("buildMailto", () => {
  it("addresses the mail and names the sender in the subject", () => {
    const link = buildMailto("team@example.com", DRAFT);
    expect(link.startsWith("mailto:team@example.com?subject=")).toBe(true);
    expect(decodeURIComponent(link)).toContain("Enquiry from Sam Reid, Northgate Pharmacy");
  });

  it("writes the message and a signature into the body", () => {
    const body = decodeURIComponent(
      buildMailto("team@example.com", DRAFT).split("&body=")[1] ?? "",
    );
    expect(body).toBe(
      "We need a wholesale quote.\n\nSam Reid, Northgate Pharmacy\nsam@northgate.example",
    );
  });

  it("leaves the company out when it is empty", () => {
    const link = buildMailto("team@example.com", { ...DRAFT, company: "" });
    expect(decodeURIComponent(link)).toContain("Enquiry from Sam Reid&");
  });
});
