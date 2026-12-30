import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Carte blanche à filet fin, sans ombre.
 * Adaptée de Tailark, collection Dusk (licence MIT, voir LICENCES-TIERCES.md).
 */
export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("rounded-xl bg-white text-ink ring ring-ink/8", className)}
    >
      {children}
    </div>
  );
}
