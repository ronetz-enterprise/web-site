import Image from "next/image";
import type { ReactNode, Ref } from "react";
import {
  exampleBusiness,
  offers,
  operators,
  type Offer,
  type Operator,
} from "@/content/examples";
import { cn } from "@/lib/cn";
import { formatFcfa, netOf } from "@/lib/money";
import { BigMoney, Glyph, ShowCard } from "./showcase";

/*
 * Les pages d'achat du client, simplifiées pour la vitrine.
 * Elles s'essaient : on choisit, on paie, on reçoit ses codes. Rien n'est envoyé.
 */

/** La carte du client : le lieu qui vend, puis la page. */
export function PurchaseFrame({ children }: { children: ReactNode }) {
  return (
    <ShowCard className="flex min-h-[450px] flex-1 flex-col p-5 sm:p-6">
      <p className="mb-5 text-sm font-medium text-brand">
        Wi-Fi de {exampleBusiness}
      </p>
      {children}
    </ShowCard>
  );
}

type TitleRef = Ref<HTMLHeadingElement>;

function Title({ ref, children }: { ref?: TitleRef; children: ReactNode }) {
  return (
    <h3
      ref={ref}
      tabIndex={-1}
      className="text-[22px] leading-tight font-semibold tracking-[-0.02em] outline-none"
    >
      {children}
    </h3>
  );
}

export function ChooseOffer({
  titleRef,
  onChoose,
}: {
  titleRef: TitleRef;
  onChoose: (offer: Offer) => void;
}) {
  return (
    <>
      <Title ref={titleRef}>Choisissez votre accès</Title>
      <div className="mt-5 grid gap-3">
        {offers.map((offer) => (
          <button
            key={offer.name}
            type="button"
            onClick={() => onChoose(offer)}
            className="group flex min-h-[78px] items-center justify-between gap-3 rounded-xl border border-line-strong px-4 text-left transition-colors hover:border-brand hover:bg-tint"
          >
            <span>
              <span className="block text-[17px] font-semibold">
                {offer.name}
              </span>
              <span className="text-sm text-muted">{offer.devices}</span>
            </span>
            <span className="flex items-center gap-2">
              <BigMoney value={offer.price} className="text-2xl" />
              <Glyph
                name="next"
                className="size-4 text-muted group-hover:text-brand"
              />
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

/** D'abord l'opérateur, puis le numéro à débiter, comme dans l'application. */
export function PayOffer({
  titleRef,
  offer,
  operator,
  onOperator,
  onBack,
  onPay,
}: {
  titleRef: TitleRef;
  offer: Offer;
  operator: Operator | null;
  onOperator: (operator: Operator | null) => void;
  onBack: () => void;
  onPay: () => void;
}) {
  return (
    <>
      <button
        type="button"
        aria-label="Revenir en arrière"
        onClick={() => (operator ? onOperator(null) : onBack())}
        className="-mt-3 mb-1 -ml-2.5 grid size-10 place-items-center rounded-full hover:bg-tint"
      >
        <Glyph name="back" className="size-[18px]" />
      </button>
      <Title ref={titleRef}>
        {operator ? `Payer ${formatFcfa(offer.price)}` : "Comment payer ?"}
      </Title>
      <p className="mt-1 text-muted">Accès {offer.name}</p>
      {operator ? (
        <>
          <p className="mt-5 flex items-center gap-3 rounded-xl bg-tint p-3 font-medium">
            <OperatorLogo operator={operator} size={32} />
            {operator.name}
          </p>
          <p className="mt-4 mb-2 text-sm text-muted">Numéro à débiter</p>
          <p className="flex h-12 items-center gap-2 rounded-xl border border-line-strong px-4 text-muted">
            <Glyph name="phone" />
            +237
            <span className="font-medium text-ink tabular-nums">
              6 77 11 22 33
            </span>
          </p>
          <button
            type="button"
            onClick={onPay}
            className="mt-auto min-h-12 w-full rounded-lg bg-brand font-medium text-white transition-colors hover:bg-brand-dark max-lg:mt-6"
          >
            Payer {formatFcfa(offer.price)}
          </button>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
            <Glyph name="lock" className="size-3.5" />
            Votre code secret n’est jamais demandé ici.
          </p>
        </>
      ) : (
        <OperatorList onChoose={onOperator} className="mt-5" />
      )}
    </>
  );
}

export function OperatorLogo({
  operator,
  size,
}: {
  operator: Operator;
  size: number;
}) {
  return (
    <Image
      src={operator.logo}
      alt=""
      width={size}
      height={size}
      unoptimized
      className="shrink-0 rounded-lg"
    />
  );
}

/** Les moyens de paiement. Sans `onChoose`, c'est une image de la liste. */
export function OperatorList({
  onChoose,
  className,
}: {
  onChoose?: (operator: Operator) => void;
  className?: string;
}) {
  const row =
    "flex min-h-[70px] w-full items-center gap-3 px-4 py-3 text-left leading-tight";
  return (
    <ul
      className={cn(
        onChoose ? "grid gap-3" : "divide-y divide-line",
        className,
      )}
    >
      {operators.map((operator) => {
        const content = (
          <>
            <OperatorLogo operator={operator} size={38} />
            <span className="min-w-0 flex-1 font-medium">{operator.name}</span>
            <Glyph name="next" className="size-4 text-muted" />
          </>
        );
        return (
          <li key={operator.name}>
            {onChoose ? (
              <button
                type="button"
                onClick={() => onChoose(operator)}
                className={cn(
                  row,
                  "rounded-xl border border-line-strong transition-colors hover:border-brand hover:bg-tint",
                )}
              >
                {content}
              </button>
            ) : (
              <span className={row}>{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function AccessReady({
  titleRef,
  onRestart,
}: {
  titleRef: TitleRef;
  onRestart: () => void;
}) {
  return (
    <>
      <span className="grid size-12 place-items-center rounded-full bg-brand text-white">
        <Glyph name="tick" className="size-6" />
      </span>
      <div className="mt-4">
        <Title ref={titleRef}>Votre accès est prêt</Title>
      </div>
      <p className="mt-1 text-muted">Paiement reçu. Voici vos codes.</p>
      <dl className="mt-5 divide-y divide-line rounded-xl bg-tint px-4">
        {[
          { label: "Identifiant", value: "k7m4xp" },
          { label: "Mot de passe", value: "t9wr3h" },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between py-3.5">
            <dt className="text-muted">{label}</dt>
            <dd className="font-mono text-lg font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={onRestart}
        className="mt-auto min-h-12 w-full rounded-lg border border-line-strong font-medium transition-colors hover:bg-tint"
      >
        Recommencer l’essai
      </button>
    </>
  );
}

/** « Paiement reçu », avec ce qui revient au gérant. */
export function PaymentNotice({ className }: { className?: string }) {
  return (
    <ShowCard className={cn("flex items-center gap-3 p-4", className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-white">
        <Glyph name="tick" className="size-5" />
      </span>
      <p className="font-medium whitespace-nowrap">
        Paiement reçu
        <span className="block font-semibold text-brand tabular-nums">
          +&nbsp;{formatFcfa(netOf(offers[1].price))}
        </span>
      </p>
    </ShowCard>
  );
}
