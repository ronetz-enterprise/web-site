"use client";

import { useState } from "react";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { Card } from "@/components/ui/card";
import { Figure, TicketStub } from "@/components/ui/ticket";
import { commissionOn, formatFcfa, formatNumber } from "@/lib/money";

const prices = [100, 500, 1000, 2500].map((value) => ({
  value,
  label: formatNumber(value),
}));

/** Ce qui revient au gérant, selon son prix et ses ventes. */
export function EarningsCalculator() {
  const [price, setPrice] = useState(500);
  const [sales, setSales] = useState(20);

  const gross = price * sales;
  const commission = commissionOn(price) * sales;
  const net = gross - commission;

  return (
    <Card className="grid overflow-hidden lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="p-6 sm:p-9">
        <ChoiceGroup
          legend="Prix d’un accès, en FCFA"
          name="prix"
          options={prices}
          value={price}
          onChange={setPrice}
        />
        <label className="mt-7 block text-sm font-medium">
          <span className="flex items-baseline justify-between">
            Ventes par jour
            <span className="text-lg font-figure">{sales}</span>
          </span>
          <input
            type="range"
            min={1}
            max={100}
            value={sales}
            onChange={(event) => setSales(Number(event.target.value))}
            className="block h-11 w-full cursor-pointer accent-forest"
          />
        </label>
        <p className="mt-2 text-sm text-muted">
          Vos clients paient {formatFcfa(gross)} par jour. Un calcul sur vos
          chiffres, pas une promesse de revenus.
        </p>
      </div>
      <div className="stage flex items-center px-5 py-9 sm:px-10 sm:py-14">
        <div className="ticket-shadow grid flex-1 sm:grid-cols-[minmax(0,1fr)_156px]">
          <TicketStub
            tone="white"
            className="flex min-h-[208px] animate-rise flex-col wait-200 justify-between gap-6 p-6 sm:p-8"
          >
            <p className="text-[15px] font-medium">Pour vous, chaque jour</p>
            <div aria-live="polite">
              <Figure
                value={formatNumber(net)}
                className="text-[clamp(36px,12cqw,52px)]"
              />
            </div>
            <p className="text-[15px] text-ink-soft">
              Soit {formatFcfa(net * 30)} sur 30 jours.
            </p>
          </TicketStub>
          <TicketStub
            tone="pine"
            className="flex animate-tear-in wait-700 origin-top-left flex-col justify-between gap-6 p-6 max-sm:mt-2 sm:ml-3 sm:translate-y-3 sm:rotate-[4deg]"
          >
            <p className="text-[15px] font-medium">Pour Ronetz, 10&nbsp;%</p>
            <Figure
              value={formatNumber(commission)}
              className="text-[28px] text-lime"
            />
          </TicketStub>
        </div>
      </div>
    </Card>
  );
}
