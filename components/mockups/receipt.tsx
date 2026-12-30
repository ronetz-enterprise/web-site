import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { exampleBusiness, type Offer } from "@/content/examples";
import { cn } from "@/lib/cn";
import { commissionOn, formatFcfa, netOf } from "@/lib/money";
import { BigMoney, Glyph } from "./showcase";

const statuses = ["En attente", "Paiement à valider", "Vente payée"] as const;

/**
 * Le reçu du gérant, qui se remplit pendant l'achat. Il garde toujours sa forme :
 * ce qui n'est pas encore connu est une barre claire.
 */
export function SaleReceipt({
  step,
  offer,
  payment,
  className,
}: {
  /** 0 : rien, 1 : l'offre est choisie, 2 : c'est payé. */
  step: number;
  offer: Offer;
  payment?: string;
  className?: string;
}) {
  const paid = step === 2;
  return (
    <div
      aria-live="polite"
      className={cn(
        "receipt flex flex-col rounded-t-2xl bg-white p-5 pb-9 text-[15px] leading-snug text-ink sm:p-6 sm:pb-10",
        className,
      )}
    >
      <p className="flex items-center justify-between text-sm text-muted">
        <Logo className="h-4 text-forest" />
        {exampleBusiness}
      </p>
      <p className="mt-6 flex items-center gap-3 text-[22px] leading-tight font-semibold tracking-[-0.02em]">
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300",
            paid ? "bg-brand text-ink" : "bg-tint text-forest",
          )}
        >
          <Glyph name={paid ? "tick" : "access"} className="size-5" />
        </span>
        <span key={step} className="animate-tick">
          {statuses[step]}
        </span>
      </p>
      <dl className="mt-5 divide-y divide-line border-y border-line">
        <Line label="Accès" value={step > 0 && offer.name} />
        <Line label="Payé avec" value={step > 0 && payment} />
        <Line label="Prix" value={step > 0 && formatFcfa(offer.price)} />
        <Line
          label="Commission, 10 %"
          value={paid && `− ${formatFcfa(commissionOn(offer.price))}`}
        />
      </dl>
      <div className="mt-auto pt-6">
        <p className="font-medium">Pour vous</p>
        <p key={paid ? offer.name : "attente"} className="mt-2 animate-tick">
          <BigMoney
            value={paid ? netOf(offer.price) : 0}
            className={cn(
              "text-[46px]",
              paid ? "text-forest" : "text-line-strong",
            )}
          />
        </p>
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value?: ReactNode }) {
  return (
    <div className="flex h-11 items-center justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium whitespace-nowrap tabular-nums">
        {value ? (
          <span className="inline-block animate-tick">{value}</span>
        ) : (
          <span className="block h-2 w-20 rounded-full bg-line">
            <span className="sr-only">en attente</span>
          </span>
        )}
      </dd>
    </div>
  );
}
