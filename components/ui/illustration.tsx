import Image from "next/image";
import { cn } from "@/lib/cn";

/** Personnage de la charte, détouré, cadré dans son parent (`relative`). Toujours décorative. */
export function Scene({
  name,
  whole = false,
  className,
  priority = false,
}: {
  name: "payer" | "vendre" | "connecter";
  /** Montre toute la scène, sur un fond de sa couleur, au lieu de la couper pour remplir. */
  whole?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/illustrations/scene-${name}.svg`}
      alt=""
      fill
      loading={priority ? "eager" : "lazy"}
      className={cn(whole ? "object-contain" : "object-cover", className)}
    />
  );
}

export type ObjectName =
  "borne" | "boutique" | "paiement" | "ticket" | "ventes";

/** Objet de la charte, sans fond. Toujours décoratif. */
export function ObjectArt({
  name,
  size,
  className,
}: {
  name: ObjectName;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={`/illustrations/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0", className)}
    />
  );
}
