import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Deux informations aux deux bouts d'une ligne. */
export function Row({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      {children}
    </div>
  );
}
