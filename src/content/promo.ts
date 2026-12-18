/**
 * The pre-Christmas price of the stationary programme, for an admission by
 * 24 December 2026. It covers the first 4 weeks only; extending the stay,
 * detox and Rodzina PLUS keep their usual prices.
 *
 * Since Dec 18, 2026 (the owner's e-mail) the site shows no amounts for the
 * stay at all, so this shows none either: only that the price is more than
 * 20% lower (it is 22%: 14 000 zł instead of 18 000 zł, given on the phone)
 * and that the details are on the phone, in the owner's words „cena niższa
 * o ponad 20% / sprawdź szczegóły dzwoniąc”. The lowest-price line of the
 * Omnibus rule went with the amounts; whether a percentage alone still needs
 * it (art. 4 ust. 2 ustawy o informowaniu o cenach towarów i usług) is for
 * 5M Legal to confirm. Still calm: no red, no countdown, no exclamation
 * marks (art. 14 ustawy o działalności leczniczej: informing, not
 * advertising).
 *
 * Where: the /cennik card, badge and lead, /cennik/program-stacjonarny, the
 * homepage „Koszt i terminy”, a note on the alcohol, drug and medication
 * pages, and a one-time pop-up (`StayPromoPopup`).
 *
 * Everything switches itself off at `endsAt`, also on pages that were
 * prerendered before it (see `PromoSwitch`). After Christmas this file and
 * the components under `components/site/promo` can be removed.
 */
export const stayPromo = {
  /** The offer in `content/oferty.ts` the price belongs to. */
  offerSlug: "program-stacjonarny",
  href: "/cennik/program-stacjonarny",
  label: "Niższa cena do 24 grudnia",
  /** The reduction, with no amounts. */
  headline: "Cena niższa o ponad 20%",
  /** Who gets it. */
  condition: "Przy przyjęciu do 24 grudnia 2026 r.",
  /** Where the details are. */
  details: "Szczegóły podamy w rozmowie telefonicznej.",
  /** The end of 24 December in Warsaw (CET, UTC+1). */
  endsAt: "2026-12-24T23:59:59.999+01:00",
} as const;

export const STAY_PROMO_ENDS_AT = Date.parse(stayPromo.endsAt);

export function isStayPromoActive(now: number = Date.now()): boolean {
  return now <= STAY_PROMO_ENDS_AT;
}
