import Link from "next/link";
import { cn } from "@/lib/cn";

/** Lien souligné suivi d'une flèche. Au survol, le trait se redessine et la flèche avance. */
export function ArrowLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-forest",
        className,
      )}
    >
      <span className="relative after:absolute after:inset-x-0 after:top-full after:h-px after:bg-current group-hover:after:animate-underline-sweep">
        {children}
      </span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
        className="size-3.5 transition-transform duration-700 group-hover:translate-x-[5px]"
      >
        <path d="M0 8h15M9 1.5c0 3.6 2.7 6.5 6.5 6.5C11.7 8 9 10.9 9 14.5" />
      </svg>
    </Link>
  );
}
