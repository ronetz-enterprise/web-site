import { cn } from "@/lib/cn";

const paths = {
  check: "M4 10.5l4 4 8-9",
  chevron: "M5.5 8l4.5 4.5L14.5 8",
  plus: "M10 4v12M4 10h12",
  home: "M3 9l7-6 7 6v8h-5v-5H8v5H3z",
  access: "M2.5 6h15v3a1.5 1.5 0 000 3v3h-15v-3a1.5 1.5 0 000-3zM12 6v9",
  offers: "M3 3h7l7 7-7 7-7-7zM6.7 6.7h.01",
  places:
    "M10 17.5s6-5 6-9.5a6 6 0 10-12 0c0 4.5 6 9.5 6 9.5zM10 10a2 2 0 100-4 2 2 0 000 4z",
  router: "M2.5 11h15v5h-15zM5.5 13.5h.01M8.5 13.5h.01M14 11V4M6 11V4",
  finance: "M2.5 5h15v11h-15zM2.5 8.5h15M13 12.5h1.5",
};

export type IconName = keyof typeof paths;

/** Icône au trait, toujours décorative : le texte à côté porte le sens. */
export function Icon({
  name,
  className = "size-[18px]",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d={paths[name]} />
    </svg>
  );
}
