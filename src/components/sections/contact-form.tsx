"use client";

import { useEffect, useState, type FormEvent } from "react";

import { InterestField } from "@/components/sections/interest-field";
import { WhatsappToggle } from "@/components/sections/whatsapp-toggle";
import { buttonClass, ButtonArrow } from "@/components/ui/button-link";
import { FormField } from "@/components/ui/form-field";
import { Input, Textarea } from "@/components/ui/input";
import { PhoneField } from "@/components/ui/phone-field";
import { CONTACT_FORM } from "@/content/contact";
import { DEFAULT_COUNTRY, isCountryCode, type CountryCode } from "@/content/countries";
import { CONTACT } from "@/content/site";
import { useEnquiryErrors } from "@/hooks/use-enquiry-errors";
import { buildMailto } from "@/lib/contact-links";
import { formatPhone, readValues, type EnquiryField } from "@/lib/enquiry-validation";
import { onServiceEnquiry } from "@/lib/service-enquiry";

// After this long the button works again, in case the visitor closed their email app.
const SENDING_RESET_MS = 4000;

/**
 * Request form with no server: every field is checked as you go, then the visitor's email app
 * opens with the request written out.
 */
export function ContactForm({ interests }: { interests: readonly string[] }) {
  const { hasError, check, checkAll, clear } = useEnquiryErrors();
  const [isSending, setIsSending] = useState(false);
  // Choices are held here, not in the DOM, so the custom dropdowns and the switch keep their value.
  const [interest, setInterest] = useState<string | null>(null);
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRY);
  const [isWhatsapp, setIsWhatsapp] = useState(false);

  // A service picked in What we do chooses the interest; anything else the visitor typed is kept.
  useEffect(
    () =>
      onServiceEnquiry((service) => {
        if (!interests.includes(service)) return;
        setInterest(service);
        clear("interest");
      }),
    [interests, clear],
  );

  const errorOf = (field: EnquiryField) =>
    hasError(field) ? CONTACT_FORM.errors[field] : undefined;

  /** Checks a text field when it is left, and again on every key once it shows an error. */
  const eventsOf = (field: EnquiryField) => ({
    onBlur: (event: { currentTarget: { form: HTMLFormElement | null } }) => {
      if (event.currentTarget.form) check(event.currentTarget.form, field);
    },
    onInput: (event: { currentTarget: { form: HTMLFormElement | null } }) => {
      if (hasError(field) && event.currentTarget.form) check(event.currentTarget.form, field);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const first = checkAll(form);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    const values = readValues(new FormData(form));
    setIsSending(true);
    window.setTimeout(() => setIsSending(false), SENDING_RESET_MS);
    window.open(
      buildMailto(CONTACT.email, {
        name: values.name,
        company: values.company,
        email: values.email,
        phone: formatPhone(values.phoneCountry, values.phone) ?? "",
        isWhatsapp: values.whatsapp === "yes",
        interest: values.interest,
        message: values.message,
      }),
      "_self",
    );
  }

  const fields = CONTACT_FORM.fields;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
    >
      <h3 id="contact-form-title" className="font-display text-3xl sm:col-span-2">
        {CONTACT_FORM.title}
      </h3>
      <FormField name="name" label={fields.name.label} error={errorOf("name")}>
        {({ id, describedBy, isInvalid }) => (
          <Input
            id={id}
            name="name"
            {...eventsOf("name")}
            required
            maxLength={fields.name.max}
            autoComplete="name"
            aria-invalid={isInvalid}
            aria-describedby={describedBy}
          />
        )}
      </FormField>
      <FormField name="company" label={fields.company.label} hint={CONTACT_FORM.optional}>
        {({ id }) => (
          <Input
            id={id}
            name="company"
            maxLength={fields.company.max}
            autoComplete="organization"
          />
        )}
      </FormField>
      <div className="sm:col-span-2">
        <FormField name="email" label={fields.email.label} error={errorOf("email")}>
          {({ id, describedBy, isInvalid }) => (
            <Input
              id={id}
              name="email"
              {...eventsOf("email")}
              type="email"
              inputMode="email"
              required
              maxLength={fields.email.max}
              autoComplete="email"
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
            />
          )}
        </FormField>
      </div>
      <div className="grid grid-cols-1 items-start gap-5 sm:col-span-2 sm:grid-cols-[1fr_auto]">
        <FormField
          name="phone"
          label={fields.phone.label}
          hint={CONTACT_FORM.optional}
          error={errorOf("phone")}
        >
          {({ id, describedBy, isInvalid }) => (
            <PhoneField
              id={id}
              text={CONTACT_FORM.phoneField}
              country={country}
              onCountryChange={(next) => isCountryCode(next) && setCountry(next)}
              isInvalid={isInvalid}
              describedBy={describedBy}
              inputEvents={eventsOf("phone")}
            />
          )}
        </FormField>
        <WhatsappToggle isOn={isWhatsapp} onChange={setIsWhatsapp} />
      </div>
      <div className="sm:col-span-2">
        <InterestField
          options={interests}
          value={interest}
          error={errorOf("interest")}
          onChange={(next) => {
            setInterest(next);
            clear("interest");
          }}
        />
      </div>
      <div className="sm:col-span-2">
        <FormField name="message" label={fields.message.label} error={errorOf("message")}>
          {({ id, describedBy, isInvalid }) => (
            <Textarea
              id={id}
              name="message"
              {...eventsOf("message")}
              required
              rows={4}
              maxLength={fields.message.max}
              aria-invalid={isInvalid}
              aria-describedby={describedBy}
            />
          )}
        </FormField>
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={isSending}
          className={buttonClass(
            "primary",
            "cursor-pointer self-start disabled:cursor-wait disabled:opacity-70",
            true,
          )}
        >
          {CONTACT_FORM.submit}
          <ButtonArrow />
        </button>
        <p aria-live="polite" className="text-sm text-ink-soft">
          {isSending ? CONTACT_FORM.sending : CONTACT_FORM.hint}
        </p>
      </div>
    </form>
  );
}
