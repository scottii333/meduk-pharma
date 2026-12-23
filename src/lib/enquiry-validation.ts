import { DEFAULT_COUNTRY, dialCodeOf, isCountryCode } from "@/content/countries";

const LIMITS = { name: 100, company: 100, email: 254, phone: 30, message: 2000 } as const;
/** Shortest text that counts as an answer. */
const MIN = { name: 2, message: 10 } as const;
/** Digits of the number after the country code (without the trunk "0"). */
const PHONE_DIGITS = { min: 5, max: 14 } as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARACTERS = /^[\d\s()+.-]+$/;

export type EnquiryField = "name" | "email" | "phone" | "interest" | "message";
export type EnquiryErrors = Partial<Record<EnquiryField, true>>;

/** What the visitor typed or picked, as text. */
export type EnquiryValues = Record<
  "name" | "company" | "email" | "phoneCountry" | "phone" | "interest" | "whatsapp" | "message",
  string
>;

function read(data: FormData, key: string, max: number): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function readValues(data: FormData): EnquiryValues {
  return {
    name: read(data, "name", LIMITS.name),
    company: read(data, "company", LIMITS.company),
    email: read(data, "email", LIMITS.email),
    phoneCountry: read(data, "phoneCountry", 2),
    phone: read(data, "phone", LIMITS.phone),
    interest: read(data, "interest", 60),
    whatsapp: read(data, "whatsapp", 3),
    message: read(data, "message", LIMITS.message),
  };
}

/**
 * Turns what was typed into "+44 7700900123". Spaces, dashes and brackets are fine and the trunk
 * "0" is dropped. Returns "" for no number and null for one that cannot be real.
 */
export function formatPhone(country: string, typed: string): string | null {
  if (!typed.trim()) return "";
  const digits = typed.replace(/\D/g, "").replace(/^0+/, "");
  const dial = dialCodeOf(isCountryCode(country) ? country : DEFAULT_COUNTRY);
  const isInRange = digits.length >= PHONE_DIGITS.min && digits.length <= PHONE_DIGITS.max;
  return dial && isInRange && PHONE_CHARACTERS.test(typed) ? `+${dial} ${digits}` : null;
}

/** Which fields are wrong. The company and the phone number are optional; the phone is checked only when given. */
export function validateValues(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (values.name.length < MIN.name) errors.name = true;
  if (!EMAIL_PATTERN.test(values.email)) errors.email = true;
  if (formatPhone(values.phoneCountry, values.phone) === null) errors.phone = true;
  if (!values.interest) errors.interest = true;
  if (values.message.length < MIN.message) errors.message = true;
  return errors;
}
