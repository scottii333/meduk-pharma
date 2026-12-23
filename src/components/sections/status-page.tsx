import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

type StatusPageProps = {
  code: string;
  title: string;
  text: string;
  children: ReactNode;
};

/** Body of the 404 and error pages. The root layout adds the header and footer around it. */
export function StatusPage({ code, title, text, children }: StatusPageProps) {
  return (
    <main
      id="main"
      className="on-dark flex min-h-[60svh] items-center bg-brand py-24 text-surface lg:py-32"
    >
      <Container className="flex flex-col gap-6">
        <p className="text-sm font-semibold tracking-widest text-signal uppercase">{code}</p>
        <h1 className="font-display text-display tracking-display">{title}</h1>
        <p className="max-w-md text-lg text-sky-100">{text}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </Container>
    </main>
  );
}
