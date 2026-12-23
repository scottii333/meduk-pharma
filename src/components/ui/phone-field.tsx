"use client";

import Image from "next/image";
import { useMemo, type ComponentProps, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectFilter,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { COUNTRIES, dialCodeOf, type CountryCode } from "@/content/countries";
import { cn } from "@/lib/cn";

type PhoneFieldText = {
  country: string;
  search: string;
  empty: string;
  placeholder: string;
};

type PhoneFieldProps = {
  id: string;
  text: PhoneFieldText;
  country: CountryCode;
  onCountryChange: (country: CountryCode) => void;
  isInvalid: boolean;
  describedBy?: string;
  /** Extra listeners for the number input, so the form can check it as you type. */
  inputEvents?: Pick<ComponentProps<"input">, "onBlur" | "onInput">;
};

/** The number field takes digits only: other keys are refused and pasted text is cleaned. */
function rejectNonDigits(event: FormEvent<HTMLInputElement>) {
  const typed = (event.nativeEvent as InputEvent).data;
  if (typed && /\D/.test(typed)) event.preventDefault();
}

function keepDigits(event: FormEvent<HTMLInputElement>) {
  const input = event.currentTarget;
  const clean = input.value.replace(/\D/g, "");
  if (clean !== input.value) input.value = clean;
}

function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <Image
      src={`/flags/${code.toLowerCase()}.svg`}
      alt=""
      width={24}
      height={16}
      className={cn("h-4 w-6 shrink-0 rounded-[3px] border border-sky-200 object-cover", className)}
    />
  );
}

/**
 * A mobile number: a country picker (flag, dial code, search by name or code) beside the number.
 * Country names come from the browser, so nothing is stored per country.
 * The form gets two values: `phoneCountry` (the code) and `phone` (what was typed).
 */
export function PhoneField({
  id,
  text,
  country,
  onCountryChange,
  isInvalid,
  describedBy,
  inputEvents,
}: PhoneFieldProps) {
  const options = useMemo(() => {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    return COUNTRIES.map(([code, dial]) => ({ code, dial, name: names.of(code) ?? code })).sort(
      (a, b) => a.name.localeCompare(b.name, "en"),
    );
  }, []);

  return (
    <div className="flex gap-2">
      <SelectFilter>
        <Select
          name="phoneCountry"
          value={country}
          onValueChange={(value) => value && onCountryChange(value as CountryCode)}
        >
          <SelectTrigger aria-label={text.country} className="w-auto shrink-0 px-3 sm:min-w-30">
            <span className="flex items-center gap-2">
              <Flag code={country} />
              <span className="text-sm tabular-nums">+{dialCodeOf(country)}</span>
            </span>
          </SelectTrigger>
          <SelectContent
            // The popup sits outside the section, so it takes the contact section's square shape itself.
            className="shape-sharp w-[min(24rem,calc(100vw-2rem))]"
            search={{ label: text.search, placeholder: text.search, emptyText: text.empty }}
          >
            {options.map((option) => (
              <SelectItem
                key={option.code}
                value={option.code}
                label={`${option.name} +${option.dial}`}
              >
                <Flag code={option.code} />
                <span className="min-w-0 flex-1 truncate text-start">{option.name}</span>
                <span className="text-sm text-ink-soft tabular-nums">+{option.dial}</span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SelectFilter>
      <Input
        id={id}
        name="phone"
        type="tel"
        inputMode="numeric"
        pattern="[0-9]*"
        onBeforeInput={rejectNonDigits}
        onBlur={inputEvents?.onBlur}
        onInput={(event) => {
          keepDigits(event);
          inputEvents?.onInput?.(event);
        }}
        autoComplete="tel-national"
        maxLength={30}
        placeholder={text.placeholder}
        aria-invalid={isInvalid}
        aria-describedby={describedBy}
        className="min-w-0 flex-1 px-3 sm:px-4"
      />
    </div>
  );
}
