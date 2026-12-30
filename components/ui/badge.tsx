import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  ok: "bg-soft text-forest-dark",
  alert: "bg-alert text-on-alert",
};

/** Petite étiquette d'état : « En ligne », « À valider »… */
export function Badge({
  tone = "ok",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-[7px] py-0.5 text-xs font-medium whitespace-nowrap",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
