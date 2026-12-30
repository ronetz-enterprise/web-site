import type { ObjectName } from "@/components/ui/illustration";
import { env } from "@/lib/env";

export const site = {
  name: "Ronetz",
  url: env.siteUrl,
  title: "Ronetz : vendez votre Wi-Fi par Mobile Money",
  description:
    "Vos clients paient leur accès Wi-Fi par MTN MoMo ou Orange Money. Vous suivez vos revenus et vous les retirez sur votre téléphone. 10 % par vente, sans abonnement.",
};

/** Les pages de l'application. Son adresse vient de NEXT_PUBLIC_APP_URL. */
export const links = {
  register: `${env.appUrl}/register`,
  login: `${env.appUrl}/login`,
  pricing: `${env.appUrl}/pricing`,
};

export type MenuLink = {
  label: string;
  href: string;
  detail: string;
  art: ObjectName;
};

export type NavEntry =
  { label: string; href: string } | { label: string; items: MenuLink[] };

export const navigation: NavEntry[] = [
  {
    label: "Découvrir",
    items: [
      {
        label: "L’achat du client",
        href: "/#achat",
        detail: "Essayez-le à sa place",
        art: "paiement",
      },
      {
        label: "Votre journée",
        href: "/#journee",
        detail: "Ce qui change du matin au soir",
        art: "boutique",
      },
      {
        label: "Votre espace",
        href: "/#outils",
        detail: "Revenus, retraits, sites et prix",
        art: "ventes",
      },
    ],
  },
  { label: "Tarif", href: "/#tarif" },
  { label: "Commencer", href: "/#commencer" },
  { label: "Questions", href: "/#questions" },
];

/** Sans `href`, l'entrée s'affiche en simple texte (page pas encore écrite). */
export const footerColumns: {
  title: string;
  items: { label: string; href?: string }[];
}[] = [
  {
    title: "Produit",
    items: [
      { label: "Comment ça marche", href: "/#achat" },
      { label: "Votre espace", href: "/#outils" },
      { label: "Tarif", href: "/#tarif" },
    ],
  },
  {
    title: "Compte",
    items: [
      { label: "Créer mon compte", href: links.register },
      { label: "Se connecter", href: links.login },
      { label: "Questions", href: "/#questions" },
    ],
  },
  {
    title: "Informations",
    items: [
      { label: "Conditions d’utilisation (à venir)" },
      { label: "Confidentialité (à venir)" },
    ],
  },
];
