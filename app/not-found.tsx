import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <Section>
      <h1 className="text-headline font-display">Cette page n’existe pas.</h1>
      <p className="mt-3 max-w-md text-muted">
        L’adresse a peut-être changé. Repartez de l’accueil pour trouver ce que
        vous cherchez.
      </p>
      <ButtonLink href="/" className="mt-6">
        Revenir à l’accueil
      </ButtonLink>
    </Section>
  );
}
