import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  white: "",
  shell: "border-y border-line bg-shell",
};

/** Bande de page : marges, espacement vertical et fond. */
export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("px-gutter py-section", tones[tone], className)}
    >
      {children}
    </section>
  );
}
