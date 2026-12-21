// Contact section copy. The details themselves live in CONTACT in site.ts.

export const CONTACT_SECTION = {
  title: "Contact",
  intro: "Tell us what you need. We reply by email.",
  rows: { email: "Email", country: "Based in" },
  group: { label: "Group", link: "Visit Midline Investment" },
} as const;

export const CONTACT_FORM = {
  title: "Send us a request",
  fields: {
    name: { label: "Name", max: 100 },
    company: { label: "Company", max: 100 },
    email: { label: "Email", max: 254 },
    message: { label: "Your requirements", max: 2000 },
  },
  // Written into the message box when a visitor picks a service in What we do.
  serviceMessage: "Hello Meduk Pharma, I would like to know more about {service}.",
  submit: "Send request",
  sending: "Opening your email app…",
  hint: "Your email app opens with your request ready to send.",
  errors: {
    name: "Enter your name.",
    company: "Enter your company name.",
    email: "Enter an email address like name@company.com.",
    message: "Tell us briefly what you need.",
  },
} as const;
