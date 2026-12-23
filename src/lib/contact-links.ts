export type MessageDraft = {
  name: string;
  company: string;
  email: string;
  /** International form ("+44 7700900123"), or "" when the visitor left it out. */
  phone: string;
  isWhatsapp: boolean;
  interest: string;
  message: string;
};

/** A mailto: link that opens the visitor's email app with the request written out and signed. */
export function buildMailto(to: string, draft: MessageDraft): string {
  const from = draft.company ? `${draft.name}, ${draft.company}` : draft.name;
  const subject = `Enquiry from ${from}: ${draft.interest}`;
  const phone = draft.phone ? `${draft.phone}${draft.isWhatsapp ? " (WhatsApp)" : ""}` : "";
  const signature = [from, draft.email, phone].filter(Boolean).join("\n");
  const body = `${draft.message}\n\n${signature}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
