import type { ReactNode } from "react";
import { EveningScene, SalesList } from "@/components/mockups/manager-scenes";
import { PaymentNotice } from "@/components/mockups/purchase-pages";
import { ShowCard, Showcase } from "@/components/mockups/showcase";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Card } from "@/components/ui/card";
import { Scene } from "@/components/ui/illustration";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { day } from "@/content/home";
import { cn } from "@/lib/cn";

/** La journée d'un gérant : une grande carte, deux moyennes. */
export function Benefits() {
  const [morning, afternoon, evening] = day.items;
  return (
    <Section id="journee" tone="shell">
      <SectionHeading title={day.title} detail={day.detail} />
      <div className="mt-9 grid gap-4 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:grid-rows-2">
        <Moment
          item={morning}
          tickets={false}
          className="lg:row-span-2"
          visualClassName="min-h-[320px] flex-1"
        >
          <FirstSale />
        </Moment>
        <Moment
          item={afternoon}
          delay={120}
          row
          visualClassName="min-h-[290px] sm:order-last sm:w-[56%] sm:shrink-0"
          textClassName="sm:flex-1"
        >
          <WhileAway />
        </Moment>
        <Moment
          item={evening}
          delay={240}
          row
          visualClassName="min-h-[290px] sm:order-last sm:w-[56%] sm:shrink-0"
          textClassName="sm:flex-1"
        >
          <EveningTotal />
        </Moment>
      </div>
    </Section>
  );
}

function Moment({
  item,
  row,
  delay,
  className,
  visualClassName,
  textClassName,
  tickets,
  children,
}: {
  item: (typeof day.items)[number];
  /** Le texte à gauche de l'image, dès la tablette. */
  row?: boolean;
  delay?: number;
  className?: string;
  visualClassName?: string;
  textClassName?: string;
  tickets?: boolean;
  children: ReactNode;
}) {
  return (
    <Reveal delay={delay} className={cn("flex", className)}>
      <Card
        className={cn(
          "flex w-full flex-col overflow-hidden",
          row && "sm:flex-row",
        )}
      >
        <div aria-hidden="true" className={cn("flex", visualClassName)}>
          <Showcase tickets={tickets} className="w-full">
            {children}
          </Showcase>
        </div>
        <div className={cn("flex min-w-0 flex-col p-6 lg:p-7", textClassName)}>
          <p className="text-sm font-medium text-forest tabular-nums">
            {item.mark}
          </p>
          <h3 className="mt-1.5 text-lg leading-snug font-semibold text-balance">
            {item.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted">
            {item.text}
          </p>
          <ArrowLink href={item.link.href} className="mt-auto pt-2">
            {item.link.label}
          </ArrowLink>
        </div>
      </Card>
    </Reveal>
  );
}

function FirstSale() {
  return (
    <>
      <Scene name="payer" whole className="pt-6" />
      <PaymentNotice className="animate-pop wait-700 absolute! bottom-7 left-1/2 -translate-x-1/2 pr-6" />
    </>
  );
}

const centered = "absolute! top-1/2 left-1/2 w-[min(300px,86%)] -translate-1/2";

function WhileAway() {
  return (
    <ShowCard className={cn("px-5 pt-2 pb-5", centered)}>
      <SalesList />
    </ShowCard>
  );
}

function EveningTotal() {
  return <EveningScene className={centered} />;
}
