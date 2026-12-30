import { ButtonLink } from "@/components/ui/button";
import { Scene } from "@/components/ui/illustration";
import { Reveal } from "@/components/ui/reveal";
import { finalCall } from "@/content/home";
import { links } from "@/content/site";

/** Dernier appel : le gérant à son comptoir, dont le store dépasse du cadre. */
export function FinalCall() {
  return (
    <section className="px-gutter pt-10 pb-16 lg:pt-16 lg:pb-24">
      <Reveal className="relative rounded-xl bg-shell ring ring-line px-6 pt-10 sm:px-10 sm:pb-12 lg:px-14 lg:py-16">
        <div className="sm:max-w-[52%]">
          <h2 className="text-headline font-display text-balance">
            {finalCall.title}
          </h2>
          <p className="mt-3 max-w-[28em] text-pretty text-ink-soft">
            {finalCall.text}
          </p>
          <ButtonLink href={links.register} size="lg" className="mt-6">
            Créer mon compte
          </ButtonLink>
        </div>
        <div className="animate-rise wait-300 relative mt-8 h-[280px] sm:mt-0 sm:absolute sm:right-[4%] sm:bottom-0 sm:h-[calc(100%+64px)] sm:w-[40%]">
          <Scene name="vendre" whole className="object-bottom" />
        </div>
      </Reveal>
    </section>
  );
}
