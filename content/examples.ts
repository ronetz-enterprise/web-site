/** Données d'exemple montrées dans les écrans du site. Aucune ne vient d'un vrai gérant. */

export type Offer = {
  name: string;
  devices: string;
  speed: string;
  price: number;
};

export const exampleBusiness = "Cyber Akwa";

export const offers: Offer[] = [
  {
    name: "1 heure",
    devices: "1 appareil",
    speed: "2 Mbit/s",
    price: 100,
  },
  {
    name: "24 heures",
    devices: "1 appareil",
    speed: "4 Mbit/s",
    price: 500,
  },
  {
    name: "7 jours",
    devices: "2 appareils",
    speed: "4 Mbit/s",
    price: 2500,
  },
];

export const operators = [
  { name: "MTN Mobile Money", logo: "/payment-logos/mtn-momo.svg" },
  { name: "Orange Money", logo: "/payment-logos/orange-money.svg" },
];
export type Operator = (typeof operators)[number];

export const today = { revenue: 7560, yesterday: 6930, balance: 48600 };

/** Revenus cumulés du jour : [heure, montant]. */
export const dayCurve = [
  [7, 0],
  [8, 900],
  [9, 2250],
  [10, 2790],
  [11, 2790],
  [12, 4140],
  [13, 5220],
  [15, 5400],
  [16, 5400],
  [17, 5670],
  [18, 7110],
  [18.7, 7560],
] as const;

export const recentSales = [
  { time: "14 h 37", offer: offers[0] },
  { time: "14 h 12", offer: offers[1] },
  { time: "13 h 50", offer: offers[1] },
];

export const places = [
  { name: "Cyber Akwa", online: true },
  { name: "Bar Bonanjo", online: false },
  { name: "Hôtel Deïdo", online: true },
];

export const todos = [
  {
    text: "Bar Bonanjo ne répond plus depuis 11 h 40.",
    action: "Voir le routeur",
  },
  {
    text: "4 accès expirent ce soir : vos clients devront en racheter un.",
    action: "Voir les accès",
  },
];
