import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricing } from "@/content/home";
import { links } from "@/content/site";
import { EarningsCalculator } from "./earnings-calculator";

/** Le tarif, montré comme un ticket dont Ronetz détache un petit talon. */
export function Pricing() {
  return (
    <Section id="tarif" tone="shell" className="overflow-hidden">
      <SectionHeading title={pricing.title} detail={pricing.detail} />
      <Reveal className="mt-9 lg:mt-12">
        <EarningsCalculator />
      </Reveal>
      <div className="mt-7 flex flex-col justify-between gap-x-10 gap-y-3 text-[15px] text-muted lg:flex-row lg:items-center">
        <p className="max-w-[48em] text-pretty">
          {pricing.included}{" "}
          <strong className="font-medium text-ink">{pricing.launch}</strong>
        </p>
        <Link
          href={links.pricing}
          className="inline-flex min-h-11 shrink-0 items-center font-medium text-forest underline underline-offset-4"
        >
          Voir le tarif en détail
        </Link>
      </div>
    </Section>
  );
}
