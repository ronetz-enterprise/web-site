import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

/** Titre de section : une affirmation, puis une phrase qui l'explique. */
export function SectionHeading({
  title,
  detail,
  className,
}: {
  title: string;
  detail?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-[640px]", className)}>
      <h2 className="text-headline font-display text-balance">{title}</h2>
      {detail && (
        <p className="mt-3 text-base leading-relaxed text-pretty text-muted lg:text-[17px]">
          {detail}
        </p>
      )}
    </Reveal>
  );
}
