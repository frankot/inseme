/**
 * The holiday price of the stationary programme, for an admission by
 * 1 January 2027 (it was 24 December 2026 until the user moved the end on
 * Dec 18, 2026). It covers the first 4 weeks only; extending the stay,
 * detox and Rodzina PLUS keep their usual prices.
 *
 * Since Dec 18, 2026 (the owner's e-mail) the site shows no amounts for the
 * stay at all, so this shows none either, and no percentage (the user's
 * call the same day: keep it general): only that there is a lower price for
 * an admission by Jan 1 and that the details are on the phone (14 000 zł
 * instead of 18 000 zł, given there). The Omnibus lowest-price line went
 * with the amounts. Still calm: no red, no countdown, no exclamation marks
 * (art. 14 ustawy o działalności leczniczej: informing, not advertising).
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
  /** The badge on the offer card and page. */
  label: "Niższa cena do 1 stycznia",
  /** Over the note on the pages, where „Niższa cena” follows in large type. */
  eyebrow: "Do 1 stycznia",
  /**
   * Over the pop-up. The word „promocja” was kept off the site until
   * Dec 18, 2026 (art. 14); the user asked for it here that day.
   */
  popupEyebrow: "Promocja świąteczno-noworoczna",
  /** The reduction, with no amounts and no percentage. */
  headline: "Niższa cena",
  /** Who gets it. */
  condition: "Przy przyjęciu do 1 stycznia 2027 r.",
  /** Under the price slot, beside the badge: the two above in one line. */
  terms: "Przy przyjęciu do 1 stycznia 2027 r. obowiązuje niższa cena.",
  /** Where the details are. */
  details: "Szczegóły podamy w rozmowie telefonicznej.",
  /** The end of 1 January 2027 in Warsaw (CET, UTC+1). */
  endsAt: "2027-01-01T23:59:59.999+01:00",
} as const;

export const STAY_PROMO_ENDS_AT = Date.parse(stayPromo.endsAt);

export function isStayPromoActive(now: number = Date.now()): boolean {
  return now <= STAY_PROMO_ENDS_AT;
}
