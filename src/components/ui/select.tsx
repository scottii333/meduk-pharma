"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown, Search } from "lucide-react";

import { FIELD_CONTROL } from "@/components/ui/input";
import { cn } from "@/lib/cn";

/**
 * Select on Base UI with our own popup (never the browser's list). The popup opens under the
 * field and flips above it when there is no room below. It is as wide as the field and scrolls
 * inside the space that is left. Arrow keys, typing to jump, Esc and screen readers work as in a
 * native select, and the chosen value still goes out with the form.
 */
const Select = SelectPrimitive.Root;
/** Wrap a `Select` in this, and give its content a `search`, to let people type to filter. */
const SelectFilter = SelectPrimitive.FilterProvider;

function SelectValue(props: SelectPrimitive.Value.Props) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

type WithClass<T> = Omit<T, "className"> & { className?: string };

function SelectTrigger({
  className,
  children,
  ...props
}: WithClass<SelectPrimitive.Trigger.Props>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        FIELD_CONTROL,
        "group flex cursor-pointer items-center justify-between gap-2 text-start data-popup-open:border-blue-700 data-popup-open:ring-4 data-popup-open:ring-blue-700/20",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <SelectPrimitive.Icon
        render={
          <span
            aria-hidden="true"
            className="grid size-6 shrink-0 place-items-center rounded-chip bg-sky-100 text-blue-700 transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
          />
        }
      >
        <ChevronDown className="size-4" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

type SelectSearch = { label: string; placeholder: string; emptyText: string };

function SelectContent({
  className,
  children,
  search,
  ...props
}: WithClass<SelectPrimitive.Popup.Props> & { search?: SelectSearch }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side="bottom"
        align="start"
        sideOffset={8}
        collisionPadding={12}
        alignItemWithTrigger={false}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "flex max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) flex-col overflow-hidden rounded-card border border-sky-200 bg-surface p-2 text-ink shadow-lift transition-[opacity,transform] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-2 data-[side=top]:data-starting-style:translate-y-2 motion-reduce:transition-none",
            className,
          )}
          {...props}
        >
          {search ? (
            <div className="relative mb-2 shrink-0">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-field"
              />
              <SelectPrimitive.Input
                aria-label={search.label}
                placeholder={search.placeholder}
                className="min-h-11 w-full rounded-field border border-field bg-surface ps-11 pe-3.5 text-base text-ink outline-none placeholder:text-field focus:border-blue-700 focus:ring-4 focus:ring-blue-700/20"
              />
            </div>
          ) : null}
          {search ? (
            <SelectPrimitive.Empty className="px-4 py-3 text-base text-ink-soft">
              {search.emptyText}
            </SelectPrimitive.Empty>
          ) : null}
          <SelectPrimitive.List className="min-h-0 flex-1 overflow-y-auto outline-none">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({ className, children, ...props }: WithClass<SelectPrimitive.Item.Props>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-field px-3.5 text-base outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-sky-100 data-highlighted:text-blue-800 data-selected:font-semibold",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-3">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span aria-hidden="true" className="grid size-5 shrink-0 place-items-center" />}
      >
        <Check className="size-4 text-blue-700" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export { Select, SelectContent, SelectFilter, SelectItem, SelectTrigger, SelectValue };
