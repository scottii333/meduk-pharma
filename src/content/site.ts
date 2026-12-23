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

// TODO(confirm): Meduk's phone and street address. The page shows the country only until then.
// Add a phone row once a number is confirmed.
// The owner's logo spells the company out as "Medical UK Pharma"; the site text uses the short name
// "Meduk Pharma". TODO(confirm): which one is the legal and trading name.
export const LOGO_WORDMARK = "Medical UK Pharma";

export const CONTACT = {
  email: "info@medukpharma.com",
  country: "United Kingdom",
  countryCode: "GB",
} as const;

export const GROUP = {
  name: "Midline Investment LLC",
  url: "https://midline-investment.com",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Why Meduk", href: "/#why" },
] as const;
