"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { TextField } from "@/components/sections/contact-fields";
import { buttonClass } from "@/components/ui/button-link";
import { CONTACT_FORM } from "@/content/contact";
import { CONTACT } from "@/content/site";
import { buildMailto, type MessageDraft } from "@/lib/contact-links";
import { enquiryMessage, onServiceEnquiry } from "@/lib/service-enquiry";

type Errors = Partial<Record<keyof MessageDraft, string>>;

const FIELDS = ["name", "company", "email", "message"] as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// After this long the button works again, in case the visitor closed their email app.
const SENDING_RESET_MS = 4000;

function validate(draft: MessageDraft): Errors {
  const errors: Errors = {};
  for (const name of FIELDS) {
    if (!draft[name]) errors[name] = CONTACT_FORM.errors[name];
  }
  if (draft.email && !EMAIL_PATTERN.test(draft.email)) errors.email = CONTACT_FORM.errors.email;
  return errors;
}

/** Request form with no server: it checks the fields, then opens the visitor's email app with the request written out. */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [prefill, setPrefill] = useState("");
  const [isSending, setIsSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const lastPrefill = useRef("");

  // A service picked in What we do opens the message; anything the visitor wrote themselves is kept.
  useEffect(
    () =>
      onServiceEnquiry((service) => {
        const box = formRef.current?.elements.namedItem("message");
        const written = box instanceof HTMLTextAreaElement ? box.value.trim() : "";
        if (written && written !== lastPrefill.current) return;
        const message = enquiryMessage(CONTACT_FORM.serviceMessage, service);
        lastPrefill.current = message;
        setPrefill(message);
        setErrors((current) => ({ ...current, message: undefined }));
      }),
    [],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const draft: MessageDraft = {
      name: read("name"),
      company: read("company"),
      email: read("email"),
      message: read("message"),
    };
    const found = validate(draft);
    setErrors(found);

    const firstInvalid = FIELDS.find((name) => found[name]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setIsSending(true);
    window.setTimeout(() => setIsSending(false), SENDING_RESET_MS);
    window.open(buildMailto(CONTACT.email, draft), "_self");
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="flex flex-col gap-4"
    >
      <h3 id="contact-form-title" className="font-display text-3xl tracking-tight">
        {CONTACT_FORM.title}
      </h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" autoComplete="name" error={errors.name} />
        <TextField name="company" autoComplete="organization" error={errors.company} />
      </div>
      <TextField name="email" type="email" autoComplete="email" error={errors.email} />
      <TextField
        key={prefill}
        name="message"
        isMultiline
        defaultValue={prefill}
        error={errors.message}
      />
      <button
        type="submit"
        disabled={isSending}
        className={buttonClass(
          "primary",
          "mt-1 cursor-pointer self-start disabled:cursor-wait disabled:opacity-70",
        )}
      >
        {CONTACT_FORM.submit}
      </button>
      <p aria-live="polite" className="text-sm text-ink-soft">
        {isSending ? CONTACT_FORM.sending : CONTACT_FORM.hint}
      </p>
    </form>
  );
}
