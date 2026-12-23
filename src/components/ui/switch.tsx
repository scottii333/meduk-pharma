"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/lib/cn";

/** An on/off switch on Base UI: space or enter toggles it, a screen reader hears it as a switch. */
type SwitchProps = Omit<SwitchPrimitive.Root.Props, "className"> & { className?: string };

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "relative inline-flex h-8 w-14 shrink-0 items-center rounded-chip border border-field bg-sky-200 p-0.5 transition-colors duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 data-checked:border-blue-700 data-checked:bg-blue-700 data-disabled:opacity-50 motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-6 rounded-chip bg-surface shadow-sm transition-transform duration-200 data-checked:translate-x-6 motion-reduce:transition-none" />
    </SwitchPrimitive.Root>
  );
}
