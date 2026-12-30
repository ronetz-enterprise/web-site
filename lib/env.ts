/*
 * Les adresses extérieures au site, lues dans les variables d'environnement.
 * Aucune vraie adresse de secours : s'il en manque une, la construction du site s'arrête,
 * au lieu de publier un mauvais lien. En développement, un avertissement suffit et le lien
 * reste sur ce site. Modèle à copier : `.env.example`.
 *
 * Écrire chaque `process.env.NEXT_PUBLIC_…` en entier : Next.js le remplace à la construction.
 */

function address(name: string, value: string | undefined) {
  if (!value || !/^https?:\/\//.test(value) || !URL.canParse(value)) {
    const message = `${name} est ${value ? "invalide" : "absente"}. Donnez une adresse complète, comme https://exemple.com, dans .env.local ou chez l'hébergeur (voir .env.example).`;
    if (process.env.NODE_ENV === "production") throw new Error(message);
    console.warn(message);
    return "http://localhost:3000";
  }
  return value.replace(/\/+$/, "");
}

export const env = {
  /** Application des gérants : compte, connexion, tarif détaillé. */
  appUrl: address("NEXT_PUBLIC_APP_URL", process.env.NEXT_PUBLIC_APP_URL),
  /** Adresse publique de ce site, pour les partages. */
  siteUrl: address("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL),
};
