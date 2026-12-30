import { ObjectArt } from "@/components/ui/illustration";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TicketStub } from "@/components/ui/ticket";
import { start } from "@/content/home";
import { cn } from "@/lib/cn";

/** Les quatre étapes, comme un carnet de tickets à détacher dans l'ordre. */
export function GettingStarted() {
  return (
    <Section id="commencer">
      <SectionHeading title={start.title} detail={start.detail} />
      <Reveal
        as="ol"
        className="cascade ticket-shadow mt-9 grid sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
      >
        {start.steps.map((step, index) => (
          <li key={step.title} className="flex">
            <TicketStub
              tone="white"
              className={cn(
                "flex w-full flex-col p-6 lg:min-h-[260px]",
                index > 0 && "perforation sm:perforation-side",
                index === 2 && "sm:max-lg:before:hidden",
              )}
            >
              <div className="flex items-start justify-between">
                <span className="text-lg leading-none font-figure text-forest">
                  {index + 1}
                </span>
                <ObjectArt
                  name={step.art}
                  size={72}
                  className="-mt-1.5 -mr-1.5"
                />
              </div>
              <h3 className="mt-5 text-[17px] leading-snug font-semibold text-balance lg:mt-auto">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[15px] text-pretty text-muted lg:min-h-[4.5em]">
                {step.text}
              </p>
            </TicketStub>
          </li>
        ))}
      </Reveal>
      <p className="mt-6 max-w-[52em] text-[15px] text-pretty text-muted">
        <strong className="font-semibold text-ink">
          {start.noRouter.title}
        </strong>{" "}
        {start.noRouter.text}
      </p>
    </Section>
  );
}
