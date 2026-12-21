// The four services named in the company profile.

export const SERVICES_SECTION = {
  title: "What we do",
  intro: "We develop and distribute pharmaceutical products to international quality standards.",
  cta: "Talk to our team",
  // Screen readers hear "Ask about Healthcare Solutions" on each service link.
  ask: "Ask about",
} as const;

export const SERVICES = [
  "Pharmaceutical Distribution",
  "Healthcare Solutions",
  "Strategic Partnerships",
  "Consulting & Advisory",
] as const;
