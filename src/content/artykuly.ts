/**
 * Editorial copy around the poradnik. The articles themselves come from the
 * `articles` table (see `src/lib/queries/articles.ts`) — only the framing
 * belongs here, the same way `team.ts` frames the roster.
 */

export type ArticlesTeaserContent = {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  linkLabel: string;
  href: string;
};

/** The four newest articles on the homepage, between Pytania and Kontakt. */
export const articlesTeaserDefaults: ArticlesTeaserContent = {
  index: "07",
  eyebrow: "Poradnik",
  title: "To, o co pytają najczęściej — spisane na spokojnie.",
  lead: "Teksty pisane przez nasz zespół i sprawdzone przed publikacją. Bez straszenia i bez obiecywania cudów.",
  linkLabel: "Wszystkie artykuły",
  href: "/porady",
};

export type LatestArticleContent = {
  index: string;
  eyebrow: string;
  /** Over the outline beside the opening paragraphs. */
  outlineLabel: string;
  reviewerLabel: string;
  readLabel: string;
  allLabel: string;
  allHref: string;
};

/**
 * The homepage's 04 when it reads into the newest article instead of listing
 * prices — the title, lead and body all come from the article itself.
 */
export const latestArticleDefaults: LatestArticleContent = {
  index: "04",
  eyebrow: "Z poradnika",
  outlineLabel: "W tym tekście",
  reviewerLabel: "Sprawdził(a)",
  readLabel: "Czytaj dalej",
  allLabel: "Wszystkie artykuły",
  allHref: "/porady",
};

export type ArticlesPageContent = {
  eyebrow: string;
  title: string;
  lead: string;
  /** Shown when nothing is published yet — an editor sees this, not a blank page. */
  emptyNote: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbHome: string;
  breadcrumbLabel: string;
  /** Footer of a single article: who checked the text before it went out. */
  reviewerLabel: string;
  /** Before the date of the last change, beside the publication date. */
  updatedLabel: string;
  /** Over the article's own list of sources, at its foot. */
  sourcesLabel: string;
  relatedTitle: string;
  backLabel: string;
  /** Beside the body: the outline, then the call card. */
  outlineLabel: string;
  /** The link from the reviewer card to their page in Zespół. */
  reviewerBioLabel: string;
  /** Over the note crediting who the text was written with (e.g. a law firm). */
  contributionLabel: string;
  readingTime: (minutes: number) => string;
  callTitle: string;
  callText: string;
  /** The category filter over the list: its name for screen readers, and the first button. */
  filterLabel: string;
  filterAll: string;
  /** Over the badges above an article's title, for screen readers. */
  categoriesLabel: string;
  /** A category page's <title>, from its heading. */
  categoryMetaTitle: (heading: string) => string;
};

export const artykulyPageDefaults: ArticlesPageContent = {
  eyebrow: "Poradnik",
  title: "Co warto wiedzieć, zanim zadzwonisz.",
  lead: "Krótkie teksty o uzależnieniu, leczeniu i o tym, jak rozmawiać z bliską osobą. Każdy sprawdzony przez specjalistów podpisanych pod tekstem.",
  emptyNote: "Przygotowujemy pierwsze teksty. W międzyczasie zadzwoń — odpowiemy na wszystko przez telefon.",
  metaTitle: "Poradnik — Insieme, ośrodek terapii uzależnień",
  metaDescription:
    "Artykuły o leczeniu uzależnień, detoksie i rozmowie z bliską osobą. Pisane przez zespół ośrodka Insieme w Magdalence.",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Poradnik",
  reviewerLabel: "Treść sprawdził(a)",
  updatedLabel: "Zaktualizowano",
  sourcesLabel: "Źródła",
  relatedTitle: "Przeczytaj również",
  backLabel: "Wszystkie artykuły",
  outlineLabel: "W tym tekście",
  reviewerBioLabel: "Biogram",
  contributionLabel: "Współpraca merytoryczna",
  readingTime: (minutes) => `${minutes} min czytania`,
  callTitle: "Wolisz porozmawiać?",
  callText: "Odbiera terapeuta z ośrodka. Rozmowa nie zobowiązuje do przyjazdu.",
  filterLabel: "Kategorie artykułów",
  filterAll: "Wszystkie",
  categoriesLabel: "Kategorie",
  categoryMetaTitle: (heading) => `${heading}: artykuły — Insieme`,
};

/**
 * One date format for every article surface. Polish time, not the server's
 * (UTC on Vercel), so a text published just after midnight shows that day.
 */
export function formatArticleDate(iso: string | null): string | null {
  if (!iso) return null;
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Warsaw",
  }).format(new Date(iso));
}

/**
 * The date of the last change, when it says something: only for a published
 * article, and only when the change came on a later day than publication. A
 * fix made the same day doesn't need a second, identical date.
 */
export function formatArticleUpdate(publishedAt: string | null, updatedAt: string | null): string | null {
  if (!publishedAt || !updatedAt || new Date(updatedAt) <= new Date(publishedAt)) return null;
  const updated = formatArticleDate(updatedAt);
  return updated === formatArticleDate(publishedAt) ? null : updated;
}
