// Word for word from the company profile ("Who we are", "Our vision", "Our mission").

export const ABOUT = {
  title: "About Meduk",
  photoAlt: "Insulated cargo crates being loaded into an aircraft at dawn",
  statement:
    "Meduk Pharma, a proud member of Midline Investment LLC, is dedicated to advancing global healthcare through the development and distribution of innovative pharmaceutical products.",
  vision: {
    label: "Our vision",
    text: "To lead pharmaceutical innovation and improve health outcomes worldwide by delivering accessible and reliable medical solutions.",
  },
  // TODO(confirm): the profile prints "supply chain-empowering"; shown here as "supply chain, empowering".
  mission: {
    label: "Our mission",
    text: "To deliver high-quality medicines efficiently and ethically through strategic partnerships and a resilient supply chain, empowering communities and shaping a healthier future.",
  },
} as const;
