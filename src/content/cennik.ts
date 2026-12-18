/**
 * Prices, in one place.
 *
 * Two price sources live here, and only one of them is real:
 *
 *  - The offers themselves (prices, pages under /cennik/<slug>) moved to
 *    `src/content/oferty.ts` on Dec 8, 2026; `cennikPageDefaults` keeps the
 *    short /cennik page's own text. The notes below are where the prices
 *    came from. The centre's published price was taken from the live
 *    article „Ile kosztuje odwyk prywatnie”
 *    (/porady/ile-kosztuje-odwyk, as edited in the panel on Nov 11, 2026):
 *    ~160 h of therapy for 4 weeks, a zadatek of half the price, detox at a
 *    partner unit ~4 500 zł / 3 doby, Rodzina PLUS 1 000 zł. Since Dec 18,
 *    2026 the stay's and the weekend therapy's prices are given only on the
 *    phone (the owner's e-mail; see `OfferPrice` in oferty.ts): no amount,
 *    deposit in złoty or price per hour of either on the site. How
 *    the consultations split against the zadatek is not known, so the page
 *    never states the remainder as an amount. The ambulatory programme
 *    („terapia ambulatoryjna”, Insieme's name for terapia podstawowa) costs
 *    ok. 1 700–2 200 zł a month depending on the number of individual
 *    sessions — the owner's figure, given on Dec 5, 2026 in her edit of the
 *    „Co po wyjściu z ośrodka?” article. When the article's numbers change,
 *    change them here too.
 *
 *    The consultations come from the client (Nov 25 and 27, 2026), not from
 *    the article: the consultation for relatives 250 zł for one person and
 *    300 zł for two, the first consultation 250 zł, both with a
 *    psychotherapist, on site or online, paid by transfer or on site, usually
 *    with a date within a week or two. The qualifying psychiatric
 *    consultation is 450 zł (it was 400 zł until Nov 25) and is credited
 *    towards the stay when the stay starts within 14 days of it; the first
 *    consultation is credited too, and the page states the same 14 days for
 *    it. Psychiatrist hours are scarce, so the psychiatric consultation is
 *    booked only after a phone call and is never offered as a step of its
 *    own: it sits in the payment block, not among the consultations.
 *
 *  - `programPrices` (the homepage „Program i ceny” list) are STILL
 *    PLACEHOLDERS, shaped like a Polish ośrodek's price list but never from the
 *    client, and they disagree with the real offer (detox is not run here).
 *    They stay hidden while `PRICES_ARE_REAL` is false: every row then reads
 *    „wycena w rozmowie” instead of a number nobody approved.
 */

import { NFZ_ARTICLE_HREF } from "./artykul-nfz";

/** Flip to true once the client's real price list is in. */
export const PRICES_ARE_REAL = false;

export type ProgramPrice = {
  /** Matches `ProgramCard.id` in `content/home.ts`. */
  id: string;
  name: string;
  /** Length of stay, or what the price is per. */
  unit: string;
  /** Formatted złoty amount, e.g. "6 900 zł". Omit when there is no fixed price. */
  priceFrom?: string;
  /** Sits under the amount — "za dobę", "za cały program". */
  priceUnit?: string;
  note?: string;
  includes: string[];
};

export const programPrices: ProgramPrice[] = [
  {
    id: "detoks",
    name: "Detoks",
    unit: "7–10 dni",
    priceFrom: "6 900 zł",
    priceUnit: "za program",
    note: "Cena zależy od długości detoksu i zastosowanych leków.",
    includes: [
      "Opieka lekarska i całodobowy dyżur pielęgniarski",
      "Leki i kroplówki w trakcie detoksu",
      "Pokój dwuosobowy i pełne wyżywienie",
      "Konsultacja psychiatryczna",
    ],
  },
  {
    id: "terapia",
    name: "Terapia 28 dni",
    unit: "28 dni",
    priceFrom: "14 900 zł",
    priceUnit: "za program",
    note: "Pobyt można skrócić albo wydłużyć — rozliczamy wtedy proporcjonalnie.",
    includes: [
      "Program terapeutyczny: grupa, sesje indywidualne, psychoedukacja",
      "Ten sam terapeuta prowadzący przez cały pobyt",
      "Pokój dwu- lub trzyosobowy i pełne wyżywienie",
      "Konsultacje psychiatryczne w trakcie pobytu",
    ],
  },
  {
    id: "rodzina",
    name: "Konsultacja dla rodziny",
    unit: "bez pacjenta",
    priceFrom: "250 zł",
    priceUnit: "300 zł dla dwóch osób",
    note: "Spotkanie z psychoterapeutą na miejscu albo online. Pierwsza rozmowa telefoniczna jest bezpłatna.",
    includes: [
      "Rozmowa z terapeutą uzależnień",
      "Jak rozmawiać z osobą, która nie chce leczenia",
      "Co robić, a czego nie robić w domu",
      "Kontakt także wtedy, gdy bliska osoba jeszcze nie jest gotowa",
    ],
  },
  {
    id: "po-pobycie",
    name: "Po pobycie",
    unit: "bezterminowo",
    priceFrom: "bezpłatnie",
    priceUnit: "dla naszych pacjentów",
    note: "Grupa wsparcia i kontakt z terapeutą po wyjeździe są wliczone w pobyt.",
    includes: [
      "Grupa wsparcia raz w tygodniu",
      "Kontakt z terapeutą prowadzącym",
      "Konsultacja przy nawrocie",
    ],
  },
];

/** The price for a program card, or null when there is nothing approved to show. */
export function priceFor(id: string): ProgramPrice | null {
  if (!PRICES_ARE_REAL) return null;
  const entry = programPrices.find((item) => item.id === id);
  return entry?.priceFrom ? entry : null;
}

export type CennikContent = {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  href: string;
  linkLabel: string;
  /** Shown in place of an amount whenever there is no approved price. */
  noPriceLabel: string;
  /** The honest line when the whole list is still unpublished. */
  noPriceLead: string;
  note: string;
};

/** The homepage teaser — the full table lives on /cennik. */
export const cennikTeaserDefaults: CennikContent = {
  index: "04",
  eyebrow: "Program i ceny",
  title: "Cztery rzeczy, z których składa się pobyt.",
  lead: "Nie każdy przechodzi przez wszystkie. Detoks bywa niepotrzebny, a rodzina czasem dzwoni jako pierwsza — kolejność ustalamy w pierwszej rozmowie.",
  href: "/cennik",
  linkLabel: "Pełny cennik",
  noPriceLabel: "wycena w rozmowie",
  noPriceLead:
    "Kwotę podajemy w pierwszej rozmowie telefonicznej, przed przyjazdem — nie po nim. Rozmowa jest bezpłatna i nie zobowiązuje do przyjazdu.",
  note: "Pierwsza rozmowa telefoniczna jest bezpłatna i nie zobowiązuje do przyjazdu.",
};

/** The cost article /cennik is a short version of. */
export const KOSZT_ARTICLE_SLUG = "ile-kosztuje-odwyk";
export const KOSZT_ARTICLE_HREF = `/porady/${KOSZT_ARTICLE_SLUG}`;

/**
 * The /cennik page since Dec 8, 2026: a short price list. Each offer is a
 * card linking to its own page under /cennik/<slug>; the offers, their
 * prices and the details live in `src/content/oferty.ts`. What stays here is
 * the page's own text: the lead, the extras without a page of their own, the
 * payment line and the closing block.
 */
export const cennikPageDefaults = {
  metaTitle: "Prywatny ośrodek leczenia uzależnień — cennik | Insieme",
  metaDescription:
    "Cennik Insieme: konsultacja od 250 zł, terapia ambulatoryjna od 1 700 zł miesięcznie. Cenę pobytu w ośrodku i terapii weekendowej podamy przez telefon.",
  eyebrow: "Cennik",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Cennik",
  title: "Ile kosztuje prywatny ośrodek leczenia uzależnień.",
  lead: "Cenę pobytu w ośrodku i terapii weekendowej, która rusza w lutym 2027 r. w centrum Warszawy, podamy w rozmowie telefonicznej, razem z najbliższym wolnym terminem. Jeśli nie wiesz jeszcze, czy pobyt jest potrzebny, zacznij od konsultacji z psychoterapeutą za 250 zł.",
  /** The lead while the pre-Christmas price runs (`content/promo.ts`); `lead` again after it. */
  leadPromo:
    "Cenę pobytu w ośrodku i terapii weekendowej, która rusza w lutym 2027 r. w centrum Warszawy, podamy w rozmowie telefonicznej, razem z najbliższym wolnym terminem. Przy przyjęciu do 24 grudnia 2026 r. cena pobytu jest niższa o ponad 20%. Jeśli nie wiesz jeszcze, czy pobyt jest potrzebny, zacznij od konsultacji z psychoterapeutą za 250 zł.",
  freeCall:
    "Pierwsza rozmowa telefoniczna jest bezpłatna i nie zobowiązuje do rozpoczęcia terapii.",
  extrasTitle: "Dodatkowo płatne",
  extras: [
    {
      title: "Rodzina PLUS",
      amount: "1 000 zł",
      body: "Rozszerzone wsparcie dla bliskich osoby, która jest w programie stacjonarnym. Jedna konsultacja z terapeutą dla rodziny jest już w cenie pobytu.",
      link: { label: "Więcej przy programie stacjonarnym", href: "/cennik/program-stacjonarny#rodzina-plus" },
    },
    {
      title: "Przedłużenie pobytu",
      noAmount: "koszt podajemy wcześniej",
      body: "Jeśli przebieg terapii wskaże, że warto zostać dłużej, decydujemy o tym wspólnie z pacjentem.",
    },
    {
      title: "Leki",
      noAmount: "pacjent wykupuje sam",
      body: "Leki zalecone przez psychiatrę i świadczenia medyczne spoza programu.",
    },
  ],
  paymentTitle: "Płatność",
  paymentBody:
    "Konsultacje opłacasz przelewem albo na miejscu. Przy programie stacjonarnym termin przyjęcia rezerwuje zadatek w wysokości połowy ceny.",
  paymentLink: { label: "Zadatek i kroki przed przyjęciem", href: "/cennik/program-stacjonarny#przed-przyjeciem" },
  closingTitle: "Nie wiesz, od czego zacząć?",
  closingBody:
    "Zadzwoń albo zostaw numer. W pierwszej rozmowie powiemy, która forma pomocy pasuje do twojej sytuacji, i podamy najbliższy wolny termin. Nie potrzebujesz skierowania.",
  articleEyebrow: "Z poradnika",
  articleBody:
    "Ile kosztuje terapia w innych prywatnych ośrodkach i na NFZ, co zwykle nie jest wliczone w cenę, o co zapytać, zanim wybierzesz ośrodek, i zasady rozliczeń w Insieme.",
  articleLinkLabel: "Przeczytaj cały artykuł",
  articleHref: KOSZT_ARTICLE_HREF,
  nfzText:
    "Leczenie w placówkach z umową z NFZ jest bezpłatne. Czym różni się od prywatnego i jak zacząć, piszemy w artykule",
  nfzLinkLabel: "Odwyk na NFZ",
  nfzHref: NFZ_ARTICLE_HREF,
} as const;
