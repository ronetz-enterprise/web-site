import { ConsoleHome, ConsoleTodos } from "@/components/mockups/console-home";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { offers } from "@/content/examples";
import { hero } from "@/content/home";
import { links } from "@/content/site";
import { cn } from "@/lib/cn";
import { formatFcfa, netOf } from "@/lib/money";

const sale = offers[1];

/** Ouverture : fond pâle uni, la promesse à gauche, l'écran du gérant et ses morceaux à droite. */
export function Hero() {
  return (
    <section className="px-gutter grid gap-x-9 gap-y-10 overflow-hidden bg-wash pt-12 pb-10 lg:grid-cols-[minmax(0,464px)_minmax(0,1fr)] lg:items-center lg:py-8">
      <div>
        <h1 className="text-display font-display lg:text-[clamp(38px,3.1vw,44px)]">
          {hero.title.map((line, index) => (
            <span
              key={line}
              className={cn(
                "block animate-rise text-balance",
                index > 0 && "wait-100",
              )}
            >
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="mt-5 animate-rise wait-220 max-w-[30em] leading-relaxed text-pretty text-ink-soft lg:text-[17px]">
          {hero.text}
        </p>
        <div className="mt-7 flex animate-rise wait-340 flex-wrap gap-2.5">
          <ButtonLink href={links.register} size="lg">
            Créer mon compte
          </ButtonLink>
          <ButtonLink href="/#achat" variant="secondary" size="lg">
            Voir un achat
          </ButtonLink>
        </div>
      </div>
      <ManagerScreens />
    </section>
  );
}

/** L'accueil du gérant, en morceaux. Une vente arrive une fois, puis l'écran reste sur sa fin. */
function ManagerScreens() {
  return (
    <div
      role="img"
      aria-label={`Exemple de l’accueil du gérant : une vente à ${formatFcfa(sale.price)} vient d’être payée, et ${formatFcfa(netOf(sale.price))} s’ajoutent à ses revenus du jour.`}
      className="relative mx-auto w-full max-w-[640px] sm:h-[512px] lg:max-xl:h-[440px]"
    >
      <div className="absolute top-0 left-0 h-[250px] w-[270px] overflow-hidden rounded-2xl bg-brand animate-pop wait-150 max-sm:hidden">
        <div className="size-full bg-[url(/patterns/motif-trait.svg)] bg-[length:252px_228px] opacity-60 brightness-0 invert" />
      </div>
      <ConsoleTodos className="animate-rise wait-600 absolute top-7 left-14 w-[330px] [zoom:0.86] max-sm:hidden lg:max-xl:[zoom:0.72]" />
      <p className="flex animate-rise wait-1600 items-center gap-3 rounded-xl bg-white px-4 py-2.5 text-[13px] max-sm:mb-3 max-sm:justify-between sm:absolute sm:top-[116px] sm:right-2 lg:max-xl:hidden">
        <span>
          <span className="block font-medium">Accès {sale.name}</span>
          <span className="text-muted">
            +&nbsp;{formatFcfa(netOf(sale.price))}
          </span>
        </span>
        <Badge>Payé</Badge>
      </p>
      <ConsoleHome className="animate-rise wait-300 [zoom:0.78] lg:max-xl:[zoom:0.58] sm:absolute sm:right-0 sm:bottom-0 sm:left-[52px]" />
    </div>
  );
}
