import { CONTACT_FORM } from "@/content/contact";
import { cn } from "@/lib/cn";

const LABEL = "text-sm font-semibold text-forest-800";
const BOX =
  "w-full min-w-0 rounded-xl border border-field bg-paper px-3.5 text-base text-ink transition-[border-color] duration-300 ease-smooth hover:border-forest-700 focus-visible:border-forest-700 aria-invalid:border-danger";

type TextFieldProps = {
  name: "name" | "company" | "email" | "message";
  error?: string;
  type?: "text" | "email";
  autoComplete?: string;
  isMultiline?: boolean;
  defaultValue?: string;
};

/** Labelled input or textarea; its error is linked with aria-describedby. */
export function TextField({
  name,
  error,
  type = "text",
  autoComplete,
  isMultiline = false,
  defaultValue = "",
}: TextFieldProps) {
  const { label, max } = CONTACT_FORM.fields[name];
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    maxLength: max,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      {isMultiline ? (
        <textarea rows={4} className={cn(BOX, "block min-h-32 resize-y py-2.5")} {...shared} />
      ) : (
        <input
          type={type}
          inputMode={type === "email" ? "email" : undefined}
          autoComplete={autoComplete}
          className={cn(BOX, "min-h-12")}
          {...shared}
        />
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
