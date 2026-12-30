import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  soft: "bg-soft text-ink",
  pale: "bg-pale text-ink",
  white: "bg-white text-ink",
  brand: "bg-brand text-white",
  pine: "bg-pine text-white",
};

/**
 * Un talon de ticket. Seul, c'est un ticket ; plusieurs côte à côte,
 * ils se tiennent par une perforation. Les montants s'y dimensionnent en `cqw`, selon la
 * largeur du talon, pour ne jamais en sortir.
 */
export function TicketStub({
  tone = "soft",
  className,
  style,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      style={style}
      className={cn(
        "ticket @container relative overflow-hidden",
        tones[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Montant, devise en petit. Il « saute » quand il change. */
export function Figure({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <span className={cn("flex items-baseline gap-1.5 font-figure", className)}>
      <span key={value} className="inline-block animate-tick leading-none">
        {value}
      </span>
      <span className="text-[max(12px,0.36em)] font-medium tracking-normal">
        FCFA
      </span>
    </span>
  );
}
