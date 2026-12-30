import { Icon } from "@/components/ui/icon";
import { highlights } from "@/content/home";

/** Les réponses aux premières craintes, sur une ligne. */
export function Highlights() {
  return (
    <section
      aria-label="Ronetz en bref"
      className="px-gutter border-t border-line"
    >
      <ul className="cascade wait-500 grid grid-cols-1 gap-x-8 gap-y-2.5 py-6 text-sm text-ink-soft min-[480px]:grid-cols-2 lg:flex lg:justify-between">
        {highlights.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Icon name="check" className="size-4 text-forest" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
