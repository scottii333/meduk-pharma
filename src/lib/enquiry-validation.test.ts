import { describe, expect, it } from "vitest";

import { formatPhone, readValues, validateValues, type EnquiryValues } from "./enquiry-validation";

const VALID: EnquiryValues = {
  name: "Sam Reid",
  company: "",
  email: "sam@northgate.example",
  phoneCountry: "GB",
  phone: "",
  interest: "Healthcare Solutions",
  whatsapp: "no",
  message: "A wholesale quote, please.",
};

describe("validateValues", () => {
  it("accepts a request with only the required fields", () => {
    expect(validateValues(VALID)).toEqual({});
  });

  it("flags every missing required field", () => {
    const empty = readValues(new FormData());
    expect(validateValues(empty)).toEqual({
      name: true,
      email: true,
      interest: true,
      message: true,
    });
  });

  it("rejects an email without a domain", () => {
    expect(validateValues({ ...VALID, email: "sam@northgate" })).toEqual({ email: true });
  });

  it("rejects a one-letter name and a message that is too short", () => {
    expect(validateValues({ ...VALID, name: "S", message: "Hi" })).toEqual({
      name: true,
      message: true,
    });
  });

  it("checks the phone number only when one is given", () => {
    expect(validateValues({ ...VALID, phone: "12" })).toEqual({ phone: true });
    expect(validateValues({ ...VALID, phone: "07700 900123" })).toEqual({});
  });
});

describe("formatPhone", () => {
  it("returns an empty string for no number", () => {
    expect(formatPhone("GB", "  ")).toBe("");
  });

  it("writes the number in international form and drops the trunk zero", () => {
    expect(formatPhone("GB", "07700 900123")).toBe("+44 7700900123");
  });

  it("falls back to the default country for an unknown code", () => {
    expect(formatPhone("ZZ", "7700900123")).toBe("+44 7700900123");
  });

  it("refuses letters and numbers that are too short or too long", () => {
    expect(formatPhone("GB", "07700 abc")).toBeNull();
    expect(formatPhone("GB", "1234")).toBeNull();
    expect(formatPhone("GB", "1".repeat(16))).toBeNull();
  });
});

describe("readValues", () => {
  it("trims what was typed and cuts it to its limit", () => {
    const data = new FormData();
    data.set("name", "  Sam Reid  ");
    data.set("message", "x".repeat(5000));

    const values = readValues(data);

    expect(values.name).toBe("Sam Reid");
    expect(values.message).toHaveLength(2000);
  });
});
