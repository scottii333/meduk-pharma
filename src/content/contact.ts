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
    phone: { label: "Phone" },
    interest: { label: "I am interested in" },
    message: { label: "Your requirements", max: 2000 },
  },
  optional: "optional",
  choose: "Choose one",
  // Added after the four services, which are listed from SERVICES.
  otherInterest: "Something else",
  phoneField: {
    country: "Country code",
    search: "Search countries",
    empty: "No country found",
    placeholder: "7700 900123",
  },
  whatsapp: { label: "On WhatsApp?", yes: "Yes", no: "No" },
  submit: "Send request",
  errorDialog: {
    title: "Request not sent",
    line: "Please email us instead.",
    close: "Close",
  },
  errors: {
    name: "Enter your name.",
    email: "Enter an email address like name@company.com.",
    phone: "Enter digits only, 5 to 14 of them.",
    interest: "Choose what you are interested in.",
    message: "Tell us briefly what you need.",
  },
} as const;
