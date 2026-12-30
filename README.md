# Site web Ronetz

Site public de Ronetz : Next.js, React et Tailwind CSS 4.

```bash
npm install
cp .env.example .env.local
npm run dev    # http://localhost:3000
npm run build  # version de production
npm run lint
```

## Où changer quoi

| Pour changer…                       | Ouvrir                            |
| ----------------------------------- | --------------------------------- |
| Un texte de la page d'accueil       | `content/home.ts`                 |
| Le menu, le pied de page, les liens | `content/site.ts`                 |
| Les chiffres d'exemple des écrans   | `content/examples.ts`             |
| Une couleur, une taille, un coin    | `app/globals.css` (bloc `@theme`) |
| L'ordre des sections                | `app/page.tsx`                    |
| Le taux de commission               | `lib/money.ts`, puis les textes   |

## Composants

- `components/ui/` : briques réutilisables partout (bouton, ticket, illustration, section, titre, questions, logo, icônes).
- `components/mockups/` : écrans simplifiés de l'application et reçu.
- `components/layout/` : barre du haut et pied de page, communs à toutes les pages.
- `components/home/` : sections de la page d'accueil, faites avec les briques ci-dessus.

Pour une nouvelle page : créer `app/ma-page/page.tsx` et assembler `Section`, `SectionHeading`, `ButtonLink`…
Un composant n'écrit jamais une couleur : il utilise un nom de la charte (`bg-brand`, `text-muted`).

## L'idée du site

Le ticket de Wi-Fi, sans le papier. Trois pièces la portent, à réutiliser sur les autres pages :

- `TicketStub` (`components/ui/ticket.tsx`) : un talon. Plusieurs côte à côte, avec `perforation`, forment un ticket à détacher.
- `Figure` (même fichier) : un montant avec sa devise en petit.
- `SaleReceipt` (`components/mockups/receipt.tsx`) : le reçu du gérant, qui se remplit pendant l'achat.

Les scènes et objets dessinés viennent de la charte : `Scene` et `ObjectArt` (`components/ui/illustration.tsx`).

## Tailles et espacements

L'échelle est dans `app/globals.css`, relevée sur les sites de Brevo et de Stripe. Grand titre 48 px au plus,
titres 32 px, texte 15 à 17 px, boutons 40 et 44 px. Rien de plus gras que 560.
Les mesures des boutons, la carte et le rythme des sections sont adaptés de Tailark (`LICENCES-TIERCES.md`).

## Réglages

Toute adresse extérieure au site passe par une variable d'environnement, lue dans `lib/env.ts`.
Copier `.env.example` en `.env.local`, ou remplir les mêmes variables chez l'hébergeur.
S'il en manque une, `npm run build` s'arrête et dit laquelle ; `npm run dev` prévient seulement. Ces adresses sont publiques.

| Variable               | Rôle                                               |
| ---------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`  | Application des gérants (compte, connexion, tarif) |
| `NEXT_PUBLIC_SITE_URL` | Adresse du site, pour les partages                 |

## Présentation

- L'ouverture suit un modèle simple : fond pâle uni (`bg-wash`), texte à gauche, écran du gérant à droite.
- Les écrans sont simplifiés pour la vitrine, jamais photographiés : une image, une idée, trois lignes au plus. `mockups/manager-scenes.tsx` (gérant), `mockups/purchase-pages.tsx` (client).
- `Showcase` : le fond de couleur avec sa rangée de tickets. `ShowCard` : la carte blanche posée devant (`mockups/showcase.tsx`).
- Aucun téléphone n'est dessiné sur le site.
- Ombres : une seule, courte (`shadow-float`), pour ce qui passe devant autre chose. Une carte posée dans la page n'a qu'un filet.
- `stage` : panneau à lumière verte, réservé aux cartes de « Votre journée » et au calculateur.
- `ticket-shadow` : contour des tickets découpés, à poser sur l'élément parent du ticket.
- Entrées : `Reveal` fait entrer un bloc quand il arrive à l'écran ; à l'intérieur, `animate-rise`, `animate-pop`, `animate-draw` et `cascade`, décalés par `wait-*` (en ms).
- Le mouvement est coupé si l'appareil demande moins d'animations.
