import type { ObjectName } from "@/components/ui/illustration";

/** Textes de la page d'accueil. Pour changer un mot du site, c'est ici. */

/** « Wi-Fi » en grand : le vrai trait d'union de la police, sans coupure de ligne. */
const WIFI = "Wi\u2060-\u2060Fi";

export const hero = {
  /** Une entrée par ligne. */
  title: [`Vendez votre ${WIFI}`, "sans tickets ni monnaie."],
  text: "Vos clients paient par MTN MoMo ou Orange Money, depuis leur téléphone. Leur accès s’active, et la vente s’ajoute à vos revenus.",
};

export const highlights = [
  "MTN MoMo et Orange Money",
  "Sans abonnement",
  "Retrait dès 1 000 FCFA",
  "Tous vos sites dans un seul compte",
];

export const purchase = {
  title: "Le ticket tient dans son téléphone.",
  detail:
    "Prenez la place de votre client. Aucun paiement réel, et rien à installer pour lui.",
  steps: [
    "Il choisit son accès",
    "Il paie par Mobile Money",
    "Il reçoit ses codes et se connecte",
  ],
};

/** La journée du gérant, qui défile à côté de ses images. */
export const day = {
  title: "Votre journée, sans la caisse à surveiller.",
  detail: "Ce qui change du matin au soir, dans un cyber comme le vôtre.",
  items: [
    {
      mark: "8 h 10",
      title: "Le premier client paie. Vous n’avez pas de monnaie à chercher.",
      text: "Il paie le montant exact depuis son téléphone. Rien à imprimer, rien à rendre.",
      link: { label: "Essayer un achat", href: "/#achat" },
    },
    {
      mark: "14 h 30",
      title: "Vous sortez. La vente continue.",
      text: "Votre page d’achat reste ouverte sans vous. Vos clients paient et se connectent seuls.",
      link: { label: "Voir comment commencer", href: "/#commencer" },
    },
    {
      mark: "21 h 45",
      title: "Vous fermez. Le total est déjà fait.",
      text: "Chaque vente est inscrite, commission déduite. Pas de cahier, pas de calculatrice.",
      link: { label: "Calculer ce qui me revient", href: "/#tarif" },
    },
  ],
};

export const tools = {
  title: "Vous vous posez la question, l’écran répond.",
  detail:
    "Votre espace Ronetz s’ouvre sur votre téléphone ou votre ordinateur. Touchez une question.",
  note: "Les noms et les chiffres de ces écrans sont des exemples.",
  items: [
    {
      question: "Combien j’ai gagné aujourd’hui ?",
      answer:
        "C’est la première chose affichée. Vous voyez ce qui vous revient, commission déjà déduite.",
    },
    {
      question: "Comment je récupère mon argent ?",
      answer:
        "Vous demandez un retrait quand vous voulez, à partir de 1 000 FCFA. Il part vers votre compte MTN MoMo ou Orange Money.",
    },
    {
      question: "Mon Wi‑Fi marche partout ?",
      answer:
        "Tous vos lieux sont dans un seul compte. Si un routeur ne répond plus, vous le voyez tout de suite.",
    },
    {
      question: "Je peux changer mes prix ?",
      answer:
        "Quand vous voulez. Vous fixez la durée, la vitesse, le nombre d’appareils et le prix de chaque offre.",
    },
  ],
};

export const pricing = {
  title: "Vous vendez, on détache 10 %. Rien d’autre.",
  detail: "Vous ne vendez pas, vous ne payez pas.",
  included:
    "Pas d’abonnement ni de frais d’inscription. Autant de sites et d’offres que vous voulez.",
  launch: "Au lancement, le premier mois est offert aux 3 premiers sites.",
};

export const start = {
  title: "Quatre étapes avant la première vente.",
  detail: "L’écran vous guide à chacune.",
  steps: [
    {
      title: "Créez votre compte",
      text: "Le nom sous lequel vous vendez, votre pays et votre premier lieu.",
      art: "boutique",
    },
    {
      title: "Fixez vos offres",
      text: "La durée, la vitesse, le nombre d’appareils et le prix.",
      art: "ticket",
    },
    {
      title: "Reliez votre routeur MikroTik",
      text: "Vous copiez une ligne et vous la collez dans le routeur.",
      art: "borne",
    },
    {
      title: "Ouvrez la vente",
      text: "Sur la page de connexion de votre Wi‑Fi, ou avec votre lien d’achat.",
      art: "paiement",
    },
  ] satisfies { title: string; text: string; art: ObjectName }[],
  noRouter: {
    title: "Pas encore de routeur ?",
    text: "Préparez vos offres dès maintenant. Vous relierez le routeur quand vous l’aurez.",
  },
};

export const faq = {
  title: "Avant de vous lancer.",
  detail: "Le routeur, l’argent, les imprévus : ce qu’il faut savoir.",
  items: [
    {
      question: "Quel routeur faut-il ?",
      answer:
        "Un routeur MikroTik dont le logiciel est en version 7.13 ou plus récente, relié à Internet, avec son Wi‑Fi public (« Hotspot ») déjà activé. Les autres marques ne sont pas prises en charge.",
    },
    {
      question: "Faut-il s’y connaître en réseau ?",
      answer:
        "Pas pour vendre ni pour suivre vos revenus. Pour relier le routeur, vous ouvrez WinBox, l’application de MikroTik, et vous y collez une ligne préparée pour vous. Chaque étape est expliquée à l’écran.",
    },
    {
      question: "Quand est-ce que je reçois mon argent ?",
      answer:
        "Quand vous demandez un retrait, à partir de 1 000 FCFA. Il est envoyé sur votre compte MTN MoMo ou Orange Money. Au-delà de 100 000 FCFA, Ronetz vérifie la demande et vous répond sous 2 jours.",
    },
    {
      question: "Et si le paiement d’un client échoue ?",
      answer:
        "Aucun accès n’est créé et vous ne payez pas de commission. Le client peut réessayer, avec le même numéro ou un autre.",
    },
    {
      question: "Quand commence le temps d’un accès ?",
      answer:
        "Dès que l’accès est créé, juste après le paiement, et non à la première connexion. Le client voit la date et l’heure de fin avec son identifiant.",
    },
    {
      question: "Dans quels pays Ronetz est-il ouvert ?",
      answer:
        "Au Cameroun uniquement pour l’instant. Si vous choisissez un autre pays à l’inscription, vous pouvez demander à être prévenu de l’ouverture.",
    },
  ],
};

export const finalCall = {
  title: `Votre ${WIFI}, vos recettes, en clair.`,
  text: "Créez votre compte et préparez vos offres. L’inscription est gratuite.",
};
