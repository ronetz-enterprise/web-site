import {
  dayCurve,
  exampleBusiness,
  offers,
  today,
  todos,
} from "@/content/examples";
import { cn } from "@/lib/cn";
import { formatNumber, netOf } from "@/lib/money";
import type { ConsoleIcon } from "./console-icons";
import { Glyph } from "./showcase";

const menu = [
  { label: "Accueil", icon: "home" },
  { label: "Accès", icon: "access" },
  { label: "Offres", icon: "offers" },
  { label: "Sites", icon: "places" },
  { label: "Routeurs", icon: "router" },
  { label: "Finances", icon: "finance" },
] satisfies { label: string; icon: ConsoleIcon }[];

/*
 * L'accueil du gérant pour l'ouverture, dessiné d'après la page « Aujourd'hui » de
 * l'application, puis réduit par `zoom`.
 */

/** La fenêtre : le menu et les revenus du jour. */
export function ConsoleHome({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex overflow-hidden rounded-2xl bg-white text-sm text-ink",
        className,
      )}
    >
      <Sidebar />
      <div className="min-w-0 flex-1 px-6 py-7 sm:px-8">
        <Today />
      </div>
    </div>
  );
}

/** Le bloc « À faire maintenant » du même écran, montré à part. */
export function ConsoleTodos({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl bg-white p-5 text-sm text-ink", className)}>
      <p className="flex items-center justify-between text-base font-semibold">
        À faire maintenant
        <Glyph name="close" />
      </p>
      {todos.map((todo) => (
        <div key={todo.action} className="mt-3.5">
          <p>{todo.text}</p>
          <p className="mt-1.5 font-medium text-forest">{todo.action}</p>
        </div>
      ))}
    </div>
  );
}

function Sidebar() {
  return (
    <div className="flex w-44 shrink-0 flex-col border-r border-line bg-shell px-3.5 py-4 max-sm:hidden">
      <div className="flex items-center gap-2 font-semibold">
        <span className="grid size-[30px] place-items-center rounded-lg border border-line bg-tint text-xs">
          {exampleBusiness[0]}
        </span>
        {exampleBusiness}
        <Glyph name="unfold" className="ml-auto size-4 text-muted" />
      </div>
      <ul className="mt-5">
        {menu.map((item, index) => (
          <li
            key={item.label}
            className={cn(
              "flex h-9 items-center gap-2",
              index === 0 && "font-semibold text-forest",
            )}
          >
            <Glyph name={item.icon} />
            {item.label}
          </li>
        ))}
      </ul>
      <p className="mt-auto flex h-9 items-center gap-2">
        <Glyph name="help" />
        Visite guidée
      </p>
    </div>
  );
}

function Today() {
  const newSale = netOf(offers[1].price);
  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
        <p className="text-2xl font-bold tracking-tight sm:text-3xl">
          Aujourd’hui
        </p>
        <span className="rounded-lg border border-line-strong px-2.5 py-2 leading-tight font-medium max-sm:hidden">
          Voir mes finances
        </span>
      </div>
      <div className="mt-6 flex flex-wrap items-start gap-x-10 gap-y-3 divide-line text-muted sm:divide-x sm:*:pr-10 sm:*:last:pr-0">
        <div>
          Revenus du jour
          <p className="relative font-console text-[34px] leading-10 text-ink">
            <span className="absolute animate-story-before opacity-0">
              <Money value={today.revenue - newSale} />
            </span>
            <span className="inline-block animate-story-after">
              <Money value={today.revenue} />
            </span>
          </p>
          <p className="text-xs">à 18&nbsp;h&nbsp;42, après commission</p>
        </div>
        <Secondary label="Hier" value={today.yesterday} />
        <Secondary
          label="Solde disponible"
          value={today.balance}
          className="max-sm:hidden"
        />
      </div>
      <DayChart />
    </>
  );
}

function Secondary({
  label,
  value,
  className,
}: {
  label: string;
  value: number;
  className?: string;
}) {
  return (
    <div className={className}>
      {label}
      <p className="font-console text-[22px] leading-10">
        <Money value={value} />
      </p>
    </div>
  );
}

/** Revenus cumulés de la journée, heure par heure, puis pointillés jusqu'à minuit. */
function DayChart() {
  const base = 140;
  const point = ([hour, value]: readonly [number, number]) =>
    `${((hour / 24) * 640).toFixed(1)} ${(base - (value / today.revenue) * 112).toFixed(1)}`;
  const [lastHour] = dayCurve[dayCurve.length - 1];
  const nowX = (lastHour / 24) * 640;

  return (
    <svg viewBox="0 0 640 172" className="mt-6 w-full text-forest">
      <path d={`M0 ${base}H640`} className="stroke-line" />
      <path
        d={`M0 ${base}L${dayCurve.map(point).join("L")}`}
        pathLength="1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="animate-draw wait-800"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={`M${nowX} 28H640`}
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 5"
        className="animate-appear opacity-60 wait-2100"
      />
      <circle
        cx={nowX}
        cy="28"
        r="4.5"
        fill="currentColor"
        className="origin-center animate-pop [transform-box:fill-box] wait-2000"
      />
      {[0, 6, 12, 18, 24].map((hour) => (
        <text
          key={hour}
          x={(hour / 24) * 640}
          y="164"
          textAnchor={hour === 24 ? "end" : "start"}
          className="fill-muted text-[11px]"
        >
          {String(hour).padStart(2, "0")} h
        </text>
      ))}
    </svg>
  );
}

function Money({ value }: { value: number }) {
  return (
    <span className="whitespace-nowrap">
      {formatNumber(value)}&nbsp;
      <span className="text-[0.85em] text-muted">FCFA</span>
    </span>
  );
}
