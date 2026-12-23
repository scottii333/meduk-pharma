"use client";

import { Mail, TriangleAlert } from "lucide-react";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonClass } from "@/components/ui/button-link";
import { CONTACT_FORM } from "@/content/contact";
import { CONTACT } from "@/content/site";

/** Shown when a request cannot be sent, so the visitor still has the address. */
export function EnquiryErrorDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const text = CONTACT_FORM.errorDialog;

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => (open ? undefined : onClose())}>
      <AlertDialogContent>
        <span
          aria-hidden="true"
          className="mx-auto grid size-12 place-items-center rounded-chip bg-danger/10 text-danger"
        >
          <TriangleAlert className="size-6" />
        </span>
        <AlertDialogTitle>{text.title}</AlertDialogTitle>
        <AlertDialogDescription>{text.line}</AlertDialogDescription>
        <a
          href={`mailto:${CONTACT.email}`}
          className="mt-4 flex min-h-11 items-center justify-center gap-2.5 rounded-field border border-field px-2 py-2 font-semibold break-all text-blue-700 transition-colors duration-200 ease-smooth hover:bg-sky-100"
        >
          <Mail aria-hidden="true" className="hidden size-5 shrink-0 sm:block" />
          {CONTACT.email}
        </a>
        <AlertDialogClose className={buttonClass("primary", "mt-5 w-full cursor-pointer")}>
          {text.close}
        </AlertDialogClose>
      </AlertDialogContent>
    </AlertDialog>
  );
}
