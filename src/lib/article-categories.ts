/**
 * The article categories — a fixed list. An article carries one or more
 * (stored as `articles.categories`, a text array, at least one to publish).
 * Each category with a published article gets a list page at
 * /porady/kategoria/<value>; the value is that path segment, so it never
 * changes once the page is indexed.
 *
 * Plain data, no imports: read by the DB schema, the admin form in the browser
 * and the site alike. Adding one means adding it here — the column is plain
 * text, so no migration — and writing its heading, lead and description.
 */
export const ARTICLE_CATEGORY_VALUES = [
  "alkohol",
  "narkotyki",
  "leki",
  "hazard",
  "dla-bliskich",
  "leczenie",
  "prawo",
  "po-leczeniu",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORY_VALUES)[number];

export type ArticleCategoryInfo = {
  value: ArticleCategory;
  /** On the filter buttons, the badges and the cards. */
  label: string;
  /** The h1 of its list page, worded the way people search. */
  heading: string;
  /** Under the h1. */
  lead: string;
  /** Meta description of its list page, up to ~155 characters. */
  description: string;
  /** What belongs here, for whoever picks categories in the panel. */
  hint: string;
};

export const ARTICLE_CATEGORIES: readonly ArticleCategoryInfo[] = [
  {
    value: "alkohol",
    label: "Alkohol",
    heading: "Uzależnienie od alkoholu",
    lead: "Jak rozpoznać problem z piciem, jak wygląda leczenie i co pomaga utrzymać abstynencję.",
    description:
      "Artykuły o uzależnieniu od alkoholu: objawy, odwyk, detoks i leki wspierające abstynencję. Pisane i sprawdzane przez zespół ośrodka Insieme.",
    hint: "picie, odwyk alkoholowy, wszywka, delirium",
  },
  {
    value: "narkotyki",
    label: "Narkotyki",
    heading: "Uzależnienie od narkotyków",
    lead: "Narkotyki i dopalacze: jak rozpoznać uzależnienie, gdzie szukać pomocy i jak wygląda leczenie.",
    description:
      "Artykuły o uzależnieniu od narkotyków i dopalaczy: objawy, detoks, leczenie i pomoc dla bliskich. Od zespołu ośrodka Insieme.",
    hint: "narkotyki, dopalacze, odwyk narkotykowy",
  },
  {
    value: "leki",
    label: "Leki",
    heading: "Uzależnienie od leków",
    lead: "Leki uspokajające, nasenne i przeciwbólowe: kiedy branie staje się problemem i jak bezpiecznie je odstawić.",
    description:
      "Artykuły o uzależnieniu od leków uspokajających, nasennych i przeciwbólowych: objawy, odstawianie i leczenie. Od zespołu ośrodka Insieme.",
    hint: "benzodiazepiny, leki nasenne, przeciwbólowe",
  },
  {
    value: "hazard",
    label: "Hazard",
    heading: "Hazard i uzależnienia od czynności",
    lead: "Hazard, gry i inne zachowania, nad którymi trudno zapanować: jak rozpoznać problem i jak wygląda terapia.",
    description:
      "Artykuły o hazardzie i uzależnieniach od czynności: objawy, terapia i pomoc dla rodziny. Od zespołu ośrodka Insieme.",
    hint: "hazard, gry, internet i inne uzależnienia od czynności",
  },
  {
    value: "dla-bliskich",
    label: "Dla bliskich",
    heading: "Dla rodziny i bliskich",
    lead: "Jak rozmawiać o leczeniu, jak pomagać, żeby nie szkodzić, i jak zadbać o siebie, gdy bliska osoba pije lub bierze.",
    description:
      "Artykuły dla rodziny osoby uzależnionej: jak rozmawiać o leczeniu, jak pomagać i gdzie szukać wsparcia dla siebie. Od zespołu ośrodka Insieme.",
    hint: "tekst pisany do rodziny lub bliskich",
  },
  {
    value: "leczenie",
    label: "Leczenie",
    heading: "Leczenie uzależnień",
    lead: "Jak wygląda leczenie: odwyk prywatny i na NFZ, detoks, koszty i przebieg terapii.",
    description:
      "Artykuły o leczeniu uzależnień: odwyk prywatny i na NFZ, detoks, koszty i przebieg terapii w ośrodku. Od zespołu ośrodka Insieme.",
    hint: "odwyk, detoks, ośrodek, koszty, przebieg terapii",
  },
  {
    value: "prawo",
    label: "Prawo i formalności",
    heading: "Prawo i formalności",
    lead: "Skierowania, zwolnienie lekarskie, przymusowe leczenie i inne sprawy urzędowe, wyjaśnione prostym językiem.",
    description:
      "Artykuły o prawie i formalnościach w leczeniu uzależnień: NFZ, zwolnienie lekarskie, przymusowe leczenie. Od zespołu ośrodka Insieme.",
    hint: "NFZ, L4, sąd, komisja, przepisy",
  },
  {
    value: "po-leczeniu",
    label: "Po leczeniu",
    heading: "Po leczeniu",
    lead: "Życie po terapii: kontynuacja leczenia, grupy wsparcia i co robić, gdy zdarzy się nawrót.",
    description:
      "Artykuły o życiu po terapii uzależnienia: kontynuacja leczenia, grupy wsparcia i nawroty. Od zespołu ośrodka Insieme.",
    hint: "po wyjściu z ośrodka, nawroty, grupy wsparcia",
  },
];

export function isArticleCategory(value: unknown): value is ArticleCategory {
  return typeof value === "string" && (ARTICLE_CATEGORY_VALUES as readonly string[]).includes(value);
}

export function articleCategoryInfo(value: string): ArticleCategoryInfo | null {
  return ARTICLE_CATEGORIES.find((category) => category.value === value) ?? null;
}

/** Known categories only, in the list's order, whatever order they were saved in. */
export function sortArticleCategories(values: readonly string[]): ArticleCategory[] {
  return ARTICLE_CATEGORY_VALUES.filter((value) => values.includes(value));
}

export function articleCategoryHref(value: ArticleCategory): string {
  return `/porady/kategoria/${value}`;
}

/**
 * Below this many published articles a category page stays out of Google
 * (noindex, still followed): one card is a thin page that only repeats the
 * article it links to.
 */
export const CATEGORY_INDEX_MIN = 2;
