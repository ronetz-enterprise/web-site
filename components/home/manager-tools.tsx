import {
  EarningsScene,
  PlacesScene,
  PriceScene,
  WithdrawScene,
} from "@/components/mockups/manager-scenes";
import { Showcase } from "@/components/mockups/showcase";
import { QuestionExplorer } from "@/components/ui/question-explorer";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { tools } from "@/content/home";

/** L'écran qui répond à chaque question, dans l'ordre de `tools.items`. */
const scenes = [EarningsScene, WithdrawScene, PlacesScene, PriceScene];

/** L'espace du gérant, présenté par les questions qu'il se pose. */
export function ManagerTools() {
  return (
    <Section id="outils">
      <SectionHeading title={tools.title} detail={tools.detail} />
      <Reveal className="mt-10 lg:mt-14">
        <QuestionExplorer
          items={tools.items.map((item, index) => {
            const Scene = scenes[index];
            return {
              ...item,
              screen: (
                <Showcase className="grid place-items-center rounded-2xl px-6 py-10 lg:h-[500px]">
                  <div className="w-full max-w-[350px]">
                    <Scene />
                  </div>
                </Showcase>
              ),
            };
          })}
        />
      </Reveal>
      <p className="mt-5 text-sm text-muted">{tools.note}</p>
    </Section>
  );
}
