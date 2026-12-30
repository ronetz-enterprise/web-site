import {
  offers,
  operators,
  places,
  recentSales,
  today,
} from "@/content/examples";
import { cn } from "@/lib/cn";
import { commissionOn, formatFcfa, netOf } from "@/lib/money";
import { OperatorLogo } from "./purchase-pages";
import { BigMoney, Glyph, ShowCard } from "./showcase";

/*
 * L'espace du gérant, simplifié pour la vitrine : l'idée de chaque écran, pas sa copie.
 * Rien n'est cliquable : placer dans un parent `aria-hidden` ou décrit par un `aria-label`.
 */

const gross = Math.round(today.revenue / 0.9);

/** « Combien j'ai gagné aujourd'hui ? » */
export function EarningsScene() {
  return (
    <ShowCard className="p-6">
      <p className="text-muted">Gagné aujourd’hui</p>
      <p className="mt-2">
        <BigMoney value={today.revenue} />
      </p>
      <SalesList className="mt-5 border-t border-line" />
    </ShowCard>
  );
}

/** Les dernières ventes : ce qui revient au gérant. */
export function SalesList({ className }: { className?: string }) {
  return (
    <ul className={cn("cascade divide-y divide-line wait-250", className)}>
      {recentSales.map(({ time, offer }) => (
        <li key={time} className="flex items-center gap-3 py-3 last:pb-0">
          <span className="grid size-9 place-items-center rounded-lg bg-tint text-forest">
            <Glyph name="access" className="size-[18px]" />
          </span>
          <span className="flex-1">
            <span className="block font-medium">{offer.name}</span>
            <span className="text-[13px] text-muted">{time}</span>
          </span>
          <span className="font-semibold whitespace-nowrap text-forest tabular-nums">
            +&nbsp;{formatFcfa(netOf(offer.price))}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** « Comment je récupère mon argent ? » */
export function WithdrawScene() {
  return (
    <ShowCard className="p-6">
      <p className="text-muted">Retirer mon argent</p>
      <p className="mt-2">
        <BigMoney value={30000} />
      </p>
      <p className="mt-5 flex animate-rise items-center gap-3 rounded-xl border-2 wait-200 border-forest p-3 font-medium">
        <OperatorLogo operator={operators[0]} size={36} />
        <span className="flex-1">
          {operators[0].name}
          <span className="block text-[13px] font-normal text-muted tabular-nums">
            6 77 11 22 33
          </span>
        </span>
        <span className="grid size-5 animate-pop place-items-center rounded-full bg-brand text-ink wait-650">
          <Glyph name="tick" className="size-3.5" />
        </span>
      </p>
      <p className="mt-4 grid h-12 animate-rise wait-320 place-items-center rounded-lg bg-brand font-medium text-ink">
        Demander le retrait
      </p>
    </ShowCard>
  );
}

/** « Mon Wi-Fi marche partout ? » */
export function PlacesScene() {
  return (
    <ShowCard className="px-6 pt-6 pb-3">
      <p className="text-xl font-semibold tracking-[-0.02em]">Mes lieux</p>
      <ul className="cascade mt-3 divide-y divide-line wait-200">
        {places.map(({ name, online }) => (
          <li key={name} className="flex items-center gap-3 py-3.5">
            <span
              className={cn(
                "grid size-10 place-items-center rounded-full",
                online ? "bg-tint text-forest" : "bg-alert text-on-alert",
              )}
            >
              <Glyph name="router" className="size-5" />
            </span>
            <span className="flex-1 font-medium">{name}</span>
            <span
              className={cn(
                "text-sm font-medium whitespace-nowrap",
                online ? "text-forest" : "text-on-alert",
              )}
            >
              {online ? "En ligne" : "Ne répond plus"}
            </span>
          </li>
        ))}
      </ul>
    </ShowCard>
  );
}

/** « Je peux changer mes prix ? » */
export function PriceScene() {
  const offer = offers[1];
  return (
    <ShowCard className="p-6">
      <div className="flex items-center justify-between">
        <p className="text-xl font-semibold tracking-[-0.02em]">
          Accès {offer.name}
        </p>
        <span className="flex h-6 w-11 items-center justify-end rounded-full bg-brand p-0.5">
          <span className="size-5 rounded-full bg-white" />
        </span>
      </div>
      <p className="mt-5 text-muted">Votre prix</p>
      <p className="mt-2 flex animate-rise items-center justify-between rounded-xl border-2 wait-200 border-forest py-3 pr-3 pl-4">
        <BigMoney value={offer.price} className="text-[30px]" />
        <span className="grid size-9 place-items-center rounded-lg bg-tint text-forest">
          <Glyph name="unfold" className="size-[18px]" />
        </span>
      </p>
      <div className="cascade mt-3 grid grid-cols-2 gap-3 wait-320">
        {[offer.speed, offer.devices].map((value) => (
          <span
            key={value}
            className="rounded-xl border border-line px-4 py-3 font-medium"
          >
            {value}
          </span>
        ))}
      </div>
    </ShowCard>
  );
}

/** Le total du soir : ce que les clients ont payé, la commission, ce qui reste. */
export function EveningScene({ className }: { className?: string }) {
  return (
    <ShowCard className={cn("cascade p-5 wait-350", className)}>
      {[
        { label: "Prix payés", value: formatFcfa(gross) },
        { label: "Commission", value: `− ${formatFcfa(commissionOn(gross))}` },
      ].map(({ label, value }) => (
        <p key={label} className="flex justify-between gap-3 pb-2.5 text-muted">
          {label}
          <span className="whitespace-nowrap tabular-nums">{value}</span>
        </p>
      ))}
      <p className="mt-1 border-t border-line pt-3.5 font-medium">Pour vous</p>
      <p className="mt-2">
        <BigMoney value={today.revenue} className="text-[32px] text-forest" />
      </p>
    </ShowCard>
  );
}
