"use client";

import { StatusPage } from "@/components/sections/status-page";
import { ButtonLink, buttonClass } from "@/components/ui/button-link";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <StatusPage code="Error" title="Something went wrong" text="Please try again in a moment.">
      <button type="button" onClick={() => retry()} className={buttonClass("signal")}>
        Try again
      </button>
      <ButtonLink href="/" variant="ghost">
        Back to home
      </ButtonLink>
    </StatusPage>
  );
}
