export type MessageDraft = {
  name: string;
  company: string;
  email: string;
  message: string;
};

/** A mailto: link that opens the visitor's email app with the request written out and signed. */
export function buildMailto(to: string, draft: MessageDraft): string {
  const from = draft.company ? `${draft.name}, ${draft.company}` : draft.name;
  const subject = `Enquiry from ${from}`;
  const signature = [from, draft.email].filter(Boolean).join("\n");
  const body = `${draft.message}\n\n${signature}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
