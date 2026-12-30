import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { footerColumns } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="px-gutter border-t border-line bg-shell grid grid-cols-2 gap-8 pt-12 pb-14 text-sm sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
      <div className="col-span-2 sm:col-span-1">
        <Logo className="h-[22px] text-forest" />
        <p className="mt-3.5 max-w-[22em] text-sm text-muted">
          Vente d’accès Wi‑Fi par Mobile Money, au Cameroun.
        </p>
      </div>
      {footerColumns.map((column) => (
        <div key={column.title}>
          <h2 className="text-sm font-semibold">{column.title}</h2>
          <ul className="mt-1.5 text-muted">
            {column.items.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <Link
                    href={href}
                    className="flex min-h-9 items-center underline-offset-4 hover:text-ink hover:underline"
                  >
                    {label}
                  </Link>
                ) : (
                  <span className="flex min-h-9 items-center">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </footer>
  );
}
