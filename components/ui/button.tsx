import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "border-brand bg-brand text-ink hover:border-brand-dark hover:bg-brand-dark",
  secondary: "border-line-strong bg-white text-ink hover:bg-tint",
  /** Sur un fond de couleur. */
  inverse:
    "border-white bg-white text-forest-dark hover:bg-tint focus-visible:outline-white",
};

const sizes = {
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-[15px]",
};

type Style = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

function buttonClass({ variant = "primary", size = "md", className }: Style) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md border font-medium whitespace-nowrap transition-colors",
    variants[variant],
    sizes[size],
    className,
  );
}

/** Bouton qui mène à une page ou à une section. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & Style) {
  return (
    <Link className={buttonClass({ variant, size, className })} {...props} />
  );
}

/** Bouton qui agit dans la page. */
export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & Style) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, className })}
      {...props}
    />
  );
}
