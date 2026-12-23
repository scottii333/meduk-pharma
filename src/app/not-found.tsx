import type { Metadata } from "next";

import { StatusPage } from "@/components/sections/status-page";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusPage code="404" title="Page not found" text="That page does not exist or has moved.">
      <ButtonLink href="/" variant="signal">
        Back to home
      </ButtonLink>
      <ButtonLink href="/#contact" variant="ghost">
        Contact us
      </ButtonLink>
    </StatusPage>
  );
}
