import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type ContainerProps = {
  className?: string;
  children: ReactNode;
};

/** The 1280px site container with the 16px phone gutter (AGENTS.md §9). */
export function Container({ className = "", children }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
