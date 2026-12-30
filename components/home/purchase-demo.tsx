"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AccessReady,
  ChooseOffer,
  PayOffer,
  PurchaseFrame,
} from "@/components/mockups/purchase-pages";
import { Showcase } from "@/components/mockups/showcase";
import { SaleReceipt } from "@/components/mockups/receipt";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { offers, operators, type Operator } from "@/content/examples";
import { cn } from "@/lib/cn";

/** Achat à essayer : les étapes, la page du client, et le reçu qui s'imprime chez le gérant. */
export function PurchaseDemo({
  title,
  detail,
  steps,
}: {
  title: string;
  detail: string;
  steps: string[];
}) {
  const [step, setStep] = useState(0);
  const [offer, setOffer] = useState(offers[1]);
  const [operator, setOperator] = useState<Operator | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  /** Change de page depuis la page elle-même : le bouton touché disparaît, le titre prend le focus. */
  const goTo = (next: number, nextOperator = operator) => {
    moveFocus.current = true;
    setStep(next);
    setOperator(nextOperator);
  };

  useEffect(() => {
    if (moveFocus.current) titleRef.current?.focus({ preventScroll: true });
    moveFocus.current = false;
  }, [step, operator]);

  return (
    <div>
      <SectionHeading title={title} detail={detail} />
      <Reveal className="mt-10 lg:mt-14">
        <Card className="overflow-hidden">
          <ol className="grid gap-1 p-3 md:grid-cols-3">
            {steps.map((item, index) => (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={step === index}
                  onClick={() => setStep(index)}
                  className="group flex min-h-13 w-full items-center gap-3 rounded-lg px-3 text-left text-[15px] text-muted hover:text-ink aria-pressed:bg-tint aria-pressed:font-medium aria-pressed:text-ink"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line-strong text-xs font-medium tabular-nums group-aria-pressed:border-brand group-aria-pressed:bg-brand group-aria-pressed:text-white">
                    {index + 1}
                  </span>
                  {item}
                </button>
              </li>
            ))}
          </ol>
          <Showcase className="px-5 pt-8 pb-10 sm:px-10 lg:pt-10 lg:pb-14">
            <div className="relative mx-auto grid max-w-[400px] gap-x-14 gap-y-10 md:max-w-[880px] md:grid-cols-2">
              <Side
                title="Sur le téléphone de votre client"
                className="wait-150"
              >
                <PurchaseFrame>
                  {step === 0 && (
                    <ChooseOffer
                      titleRef={titleRef}
                      onChoose={(chosen) => {
                        setOffer(chosen);
                        goTo(1, null);
                      }}
                    />
                  )}
                  {step === 1 && (
                    <PayOffer
                      titleRef={titleRef}
                      offer={offer}
                      operator={operator}
                      onOperator={(chosen) => goTo(1, chosen)}
                      onBack={() => goTo(0, null)}
                      onPay={() => goTo(2)}
                    />
                  )}
                  {step === 2 && (
                    <AccessReady
                      titleRef={titleRef}
                      onRestart={() => goTo(0, null)}
                    />
                  )}
                </PurchaseFrame>
              </Side>
              <Side title="Au même moment, chez vous" className="wait-450">
                <SaleReceipt
                  step={step}
                  offer={offer}
                  payment={(operator ?? operators[0]).name}
                  className="flex-1"
                />
              </Side>
            </div>
          </Showcase>
        </Card>
      </Reveal>
    </div>
  );
}

/** Un côté de l'achat : le client ou le gérant. Les deux ont la même hauteur. */
function Side({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 animate-rise flex-col", className)}>
      <p className="mb-4 text-center text-[15px] font-medium">{title}</p>
      {children}
    </div>
  );
}
