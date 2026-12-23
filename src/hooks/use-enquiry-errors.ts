"use client";

import { useCallback, useState } from "react";

import {
  readValues,
  validateValues,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry-validation";

const FIELD_ORDER: readonly EnquiryField[] = ["name", "email", "phone", "interest", "message"];

type Checked = Partial<Record<EnquiryField, boolean>>;

/**
 * Which fields show an error. A field the visitor has left (or tried to send) is checked with the
 * same rules as everywhere else; until then it shows nothing.
 */
export function useEnquiryErrors() {
  const [checked, setChecked] = useState<Checked>({});

  const hasError = (field: EnquiryField): boolean => checked[field] ?? false;

  /** Checks one field from the form's current contents. */
  function check(form: HTMLFormElement, field: EnquiryField) {
    const errors: EnquiryErrors = validateValues(readValues(new FormData(form)));
    setChecked((current) => ({ ...current, [field]: Boolean(errors[field]) }));
  }

  /** Checks every field; returns the first wrong one, or null when the form can be sent. */
  function checkAll(form: HTMLFormElement): EnquiryField | null {
    const errors = validateValues(readValues(new FormData(form)));
    setChecked(Object.fromEntries(FIELD_ORDER.map((field) => [field, Boolean(errors[field])])));
    return FIELD_ORDER.find((field) => errors[field]) ?? null;
  }

  /** Marks a field as fine, for choices that cannot be typed wrong (a picked option). */
  const clear = useCallback((field: EnquiryField) => {
    setChecked((current) => ({ ...current, [field]: false }));
  }, []);

  return { hasError, check, checkAll, clear };
}
