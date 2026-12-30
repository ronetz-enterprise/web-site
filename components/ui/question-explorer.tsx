"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

export type ExplorerItem = {
  question: string;
  answer: string;
  screen: ReactNode;
};

/**
 * Des questions, et l'écran qui y répond. Ordinateur : l'écran est à droite.
 * Téléphone : il s'ouvre sous la question.
 */
export function QuestionExplorer({
  items,
  className,
}: {
  items: ExplorerItem[];
  className?: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div
      className={cn(
        "grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-20",
        className,
      )}
    >
      <ul className="self-start border-b border-line-strong">
        {items.map((item, index) => {
          const open = index === active;
          return (
            <li key={item.question} className="border-t border-line-strong">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(index)}
                  className="flex min-h-15 w-full items-center justify-between gap-4 py-3 text-left text-[17px] font-medium text-muted hover:text-ink aria-expanded:text-ink"
                >
                  {item.question}
                  <Icon
                    name="chevron"
                    className={cn(
                      "size-4 transition-transform",
                      open && "rotate-180 lg:-rotate-90",
                    )}
                  />
                </button>
              </h3>
              <div
                className={cn(
                  "grid transition-[grid-template-rows,visibility] duration-300",
                  open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[34em] pb-5 text-[15px] leading-relaxed text-pretty text-muted">
                    {item.answer}
                  </p>
                  <div aria-hidden="true" className="p-px pb-6 lg:hidden">
                    {item.screen}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="max-lg:hidden">
        <div key={active} className="animate-tick">
          {items[active].screen}
        </div>
      </div>
    </div>
  );
}
