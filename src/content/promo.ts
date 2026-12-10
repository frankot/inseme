/**
 * The pre-Christmas price of the stationary programme (Dec 10, 2026, the
 * user's request): 4 weeks for 14 000 zł instead of 18 000 zł, for an
 * admission by 24 December 2026. It covers the first 4 weeks only; extending
 * the stay, detox and Rodzina PLUS keep their usual prices.
 *
 * How it is shown (the user's answers): the label „Cena do 24 grudnia”, the
 * new price with the old one struck through in grey, and the lowest price of
 * the 30 days before the reduction next to it (the Omnibus rule, art. 4 ust. 2
 * ustawy o informowaniu o cenach towarów i usług). No red, no percentages, no
 * countdown, no exclamation marks: art. 14 ustawy o działalności leczniczej
 * allows informing about prices, not advertising them.
 *
 * Where: the /cennik card and lead, /cennik/program-stacjonarny, the homepage
 * „Koszt i terminy”, the drug page's cost table, a note on the alcohol, drug
 * and medication pages, and a one-time pop-up (`StayPromoPopup`). Articles and
 * the FAQ keep 18 000 zł, the regular price again from 25 December.
 *
 * Everything switches itself off at `endsAt`, also on pages that were
 * prerendered before it (see `PromoSwitch`). After Christmas this file and
 * the components under `components/site/promo` can be removed.
 */
export const stayPromo = {
  /** The offer in `content/oferty.ts` the price belongs to. */
  offerSlug: "program-stacjonarny",
  href: "/cennik/program-stacjonarny",
  label: "Cena do 24 grudnia",
  price: "14 000 zł",
  regularPrice: "18 000 zł",
  /** Under the price: who gets it. */
  condition: "Przy przyjęciu do 24 grudnia 2026 r.",
  /** The Omnibus line, always next to the reduced price. */
  lowestPrice: "Najniższa cena z 30 dni przed obniżką: 18 000 zł.",
  /** The offer card's per-hour note at the reduced price (14 000 zł / ok. 160 h). */
  note: "Około 88 zł za godzinę terapii, razem z noclegiem, wyżywieniem i opieką zespołu przez całą dobę.",
  /** The end of 24 December in Warsaw (CET, UTC+1). */
  endsAt: "2026-12-24T23:59:59.999+01:00",
} as const;

export const STAY_PROMO_ENDS_AT = Date.parse(stayPromo.endsAt);

export function isStayPromoActive(now: number = Date.now()): boolean {
  return now <= STAY_PROMO_ENDS_AT;
}
