import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { faq } from "@/content/home";

export function Faq() {
  return (
    <Section
      id="questions"
      className="grid gap-8 lg:grid-cols-[minmax(0,372px)_minmax(0,1fr)] lg:gap-16"
    >
      <SectionHeading title={faq.title} detail={faq.detail} />
      <Reveal delay={120}>
        <Accordion items={faq.items} />
      </Reveal>
    </Section>
  );
}
