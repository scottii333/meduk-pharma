import { describe, expect, it } from "vitest";

import { buildMailto } from "./contact-links";

const DRAFT = {
  name: "Sam Reid",
  company: "Northgate Pharmacy",
  email: "sam@northgate.example",
  phone: "",
  isWhatsapp: false,
  interest: "Healthcare Solutions",
  message: "We need a wholesale quote.",
};

const bodyOf = (link: string) => decodeURIComponent(link.split("&body=")[1] ?? "");

describe("buildMailto", () => {
  it("addresses the mail and names the sender and the topic in the subject", () => {
    const link = buildMailto("team@example.com", DRAFT);
    expect(link.startsWith("mailto:team@example.com?subject=")).toBe(true);
    expect(decodeURIComponent(link)).toContain(
      "Enquiry from Sam Reid, Northgate Pharmacy: Healthcare Solutions",
    );
  });

  it("writes the message and a signature into the body", () => {
    expect(bodyOf(buildMailto("team@example.com", DRAFT))).toBe(
      "We need a wholesale quote.\n\nSam Reid, Northgate Pharmacy\nsam@northgate.example",
    );
  });

  it("leaves the company out when it is empty", () => {
    const link = buildMailto("team@example.com", { ...DRAFT, company: "" });
    expect(decodeURIComponent(link)).toContain("Enquiry from Sam Reid: ");
  });

  it("adds the phone number, and says when it is on WhatsApp", () => {
    const phone = "+44 7700900123";
    expect(bodyOf(buildMailto("team@example.com", { ...DRAFT, phone }))).toContain(`\n${phone}`);
    expect(
      bodyOf(buildMailto("team@example.com", { ...DRAFT, phone, isWhatsapp: true })),
    ).toContain(`${phone} (WhatsApp)`);
  });
});
