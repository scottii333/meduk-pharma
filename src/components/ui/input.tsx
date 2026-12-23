import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

/**
 * The look of every form control: a crisp white field with a navy-blue edge that thickens on focus
 * and turns red when invalid. Shared by inputs, the textarea and the select trigger.
 */
export const FIELD_CONTROL =
  "block min-h-11 w-full rounded-field border border-field bg-surface px-3.5 py-2 text-base text-ink placeholder:text-field transition-[border-color,box-shadow] duration-200 ease-smooth hover:border-blue-700 focus:border-blue-700 focus:ring-4 focus:ring-blue-700/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 aria-invalid:border-danger aria-invalid:ring-4 aria-invalid:ring-danger/15 disabled:opacity-50 motion-reduce:transition-none";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(FIELD_CONTROL, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(FIELD_CONTROL, "resize-y", className)} {...props} />;
}
