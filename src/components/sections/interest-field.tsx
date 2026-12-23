"use client";

import { FormField } from "@/components/ui/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CONTACT_FORM } from "@/content/contact";

type InterestFieldProps = {
  options: readonly string[];
  value: string | null;
  error?: string;
  onChange: (value: string | null) => void;
};

/** What the visitor wants: our own dropdown, sent as `interest`. */
export function InterestField({ options, value, error, onChange }: InterestFieldProps) {
  return (
    <FormField name="interest" label={CONTACT_FORM.fields.interest.label} error={error}>
      {({ id, describedBy, isInvalid }) => (
        <Select name="interest" required value={value} onValueChange={onChange}>
          <SelectTrigger id={id} aria-invalid={isInvalid} aria-describedby={describedBy}>
            <SelectValue>{(current: string | null) => current ?? CONTACT_FORM.choose}</SelectValue>
          </SelectTrigger>
          <SelectContent className="shape-sharp">
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </FormField>
  );
}
