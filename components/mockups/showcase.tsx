import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/money";
import { consoleIcons, type ConsoleIcon } from "./console-icons";

/*
 * La mise en scène des écrans : un fond de couleur, une rangée de tickets derrière,
 * et une seule carte blanche devant. Une image = une idée, avec le moins de données possible.
 */

/** Le fond. `tickets` ajoute la rangée de tickets derrière la carte. */
export function Showcase({
  tickets = true,
  className,
  children,
}: {
  tickets?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("stage relative overflow-hidden", className)}>
      {tickets && (
        <span className="absolute inset-x-0 top-1/2 h-[132px] -translate-y-1/2 bg-[url(/patterns/tickets.svg)] bg-center bg-repeat-x opacity-30" />
      )}
      {children}
    </div>
  );
}

/** La carte blanche, avec son liseré clair. */
export function ShowCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl bg-white text-[15px] leading-snug text-ink ring-[5px] ring-white/35",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Grand montant : la devise en petit. */
export function BigMoney({
  value,
  className = "text-[38px]",
}: {
  value: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "leading-none font-semibold tracking-[-0.03em] whitespace-nowrap tabular-nums",
        className,
      )}
    >
      {formatNumber(value)}
      <span className="ml-1.5 text-[0.45em] font-medium tracking-normal text-muted">
        FCFA
      </span>
    </span>
  );
}

export function Glyph({
  name,
  className = "size-4",
}: {
  name: ConsoleIcon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {consoleIcons[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
