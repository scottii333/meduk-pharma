"use client";

import { Switch } from "@/components/ui/switch";
import { CONTACT_FORM } from "@/content/contact";

type WhatsappToggleProps = {
  isOn: boolean;
  onChange: (isOn: boolean) => void;
};

/** "On WhatsApp?" with a switch under it. Sends `whatsapp=yes|no` with the form. */
export function WhatsappToggle({ isOn, onChange }: WhatsappToggleProps) {
  const text = CONTACT_FORM.whatsapp;
  return (
    <div>
      <span id="contact-whatsapp-label" className="mb-2 block text-sm font-semibold">
        {text.label}
      </span>
      <span className="flex min-h-11 items-center gap-3">
        <Switch
          aria-labelledby="contact-whatsapp-label"
          checked={isOn}
          onCheckedChange={onChange}
        />
        <span aria-hidden="true" className="min-w-8 text-sm font-semibold">
          {isOn ? text.yes : text.no}
        </span>
      </span>
      <input type="hidden" name="whatsapp" value={isOn ? "yes" : "no"} />
    </div>
  );
}
