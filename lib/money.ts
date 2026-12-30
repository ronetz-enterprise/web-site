/** Commission Ronetz : 10 % du prix de chaque vente. */
export const COMMISSION_RATE = 0.1;

/** 2500 → « 2 500 » (espaces insécables, identiques sur le serveur et le navigateur). */
export function formatNumber(value: number) {
  return String(value).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
}

/** 2500 → « 2 500 FCFA » */
export function formatFcfa(value: number) {
  return `${formatNumber(value)}\u00a0FCFA`;
}

export function commissionOn(price: number) {
  return Math.round(price * COMMISSION_RATE);
}

export function netOf(price: number) {
  return price - commissionOn(price);
}
