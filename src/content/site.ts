// Company facts for Meduk Pharma. Components read facts from here only; never hardcode them.
// Source: the owner confirmed on 2026-12-21 that the company profile text matches TriVX's, under
// the Meduk Pharma name, and that Meduk is UK-based (see AGENTS.md §4).

// The production domain, confirmed by the owner. NEXT_PUBLIC_SITE_URL can override it (e.g. for staging).
const PRODUCTION_URL = "https://medukpharma.com";

export const SITE = {
  name: "Meduk Pharma",
  shortName: "Meduk",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? PRODUCTION_URL,
  tagline: "Pharmaceutical innovation for a healthier world",
  // The tail of the page title, kept short so "Meduk Pharma | …" stays within 60 characters.
  titleTail: "Pharmaceutical development and distribution",
  description:
    "Meduk Pharma, a UK-based member of Midline Investment LLC, develops and distributes pharmaceutical products to international quality standards, across borders.",
  locale: "en_GB",
} as const;

// TODO(confirm): Meduk's own email, phone and street address. Until then the form writes to the
// group's address, and the page shows the country only. Add a phone row once a number is confirmed.
export const CONTACT = {
  email: "info@midline-investment.com",
  country: "United Kingdom",
  countryCode: "GB",
} as const;

export const GROUP = {
  name: "Midline Investment LLC",
  url: "https://midline-investment.com",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Meduk", href: "#why" },
] as const;
