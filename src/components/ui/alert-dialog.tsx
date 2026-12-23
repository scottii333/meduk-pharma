"use client";

import { AlertDialog as Base } from "@base-ui/react/alert-dialog";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

export const AlertDialog = Base.Root;
export const AlertDialogClose = Base.Close;

/** A centred message that waits for an answer. It is portaled, so it sets its own square shape. */
export function AlertDialogContent({ children }: { children: ReactNode }) {
  return (
    <Base.Portal>
      <Base.Backdrop className="fixed inset-0 z-90 bg-navy-950/70 transition-opacity duration-300 ease-smooth data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
      <Base.Viewport className="fixed inset-0 z-90 grid place-items-center overflow-y-auto p-4">
        <Base.Popup className="shape-sharp w-full max-w-sm rounded-card bg-surface p-6 text-center text-ink transition duration-300 ease-smooth data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none">
          {children}
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
}

export function AlertDialogTitle({ className, ...props }: ComponentProps<typeof Base.Title>) {
  return (
    <Base.Title
      className={cn("mt-4 font-display text-2xl text-balance", className as string)}
      {...props}
    />
  );
}

export function AlertDialogDescription(props: ComponentProps<typeof Base.Description>) {
  return <Base.Description className="mt-2 text-base text-balance text-ink-soft" {...props} />;
}
