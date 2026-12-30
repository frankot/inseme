import type { MetadataRoute } from "next";

import { articleCategoryHref, CATEGORY_INDEX_MIN } from "@/lib/article-categories";
import { getCmsSitemapEntries } from "@/lib/cms/get-page";
import { getArticleSitemapEntries, getCategorySitemapEntries } from "@/lib/queries/articles";
import { getScreeningSitemapEntries } from "@/lib/queries/screening";
import { getTeamSitemapEntries } from "@/lib/queries/team";
import { OFFERS, offerHref } from "@/content/oferty";
import { absoluteUrl } from "@/lib/site-url";

/**
 * Rendered on every request. As a cached route (`revalidate = 3600`, plus a
 * revalidatePath on publish) it only ever changed on a deploy: the Esperal
 * article, published Nov 3, 2026, was missing hours later, and on Dec 22 the
 * articles published Dec 20 and 21 were still missing from a sitemap that
 * matched the Dec 18 deploy. Fresh, it costs five small queries per crawl.
 */
export const dynamic = "force-dynamic";

/** Public, indexable routes. /admin and /api are never listed. */
const STATIC_ROUTES = [
  "/",
  "/osrodek",
  "/program",
  "/cennik",
  ...OFFERS.map((offer) => offerHref(offer.slug)),
  "/leczenie-alkoholizmu",
  "/leczenie-narkomanii",
  "/leczenie-lekomanii",
  "/leczenie-hazardu",
  "/terapia-uzaleznien-warszawa",
  "/dla-rodziny",
  "/detoks-i-kwalifikacja",
  "/zespol",
  "/porady",
  "/testy",
  "/faq",
  "/galeria",
  "/kontakt",
  "/polityka-prywatnosci",
];

type Entry = { updatedAt: Date };

/** One failed query drops its own dates and URLs, never the whole sitemap. */
async function orEmpty<T>(label: string, query: Promise<T[]>): Promise<T[]> {
  try {
    return await query;
  } catch (error) {
    console.error(`[sitemap] ${label} query failed`, error);
    return [];
  }
}

function newest(rows: Entry[]): Date | undefined {
  return rows.reduce<Date | undefined>(
    (max, row) => (!max || row.updatedAt > max ? row.updatedAt : max),
    undefined,
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories, team, tests, cmsPages] = await Promise.all([
    orEmpty("articles", getArticleSitemapEntries()),
    orEmpty("categories", getCategorySitemapEntries()),
    orEmpty("team", getTeamSitemapEntries()),
    orEmpty("tests", getScreeningSitemapEntries()),
    orEmpty("cms", getCmsSitemapEntries()),
  ]);

  // A date only where we know when the page last changed: CMS pages by their
  // last publish, the three lists by their newest item. Pages written in code
  // (/cennik, /kontakt…) get none, since one shared date on every URL tells
  // Google nothing and teaches it to ignore the field.
  const lastModified = new Map<string, Date | undefined>([
    ...cmsPages.map((row) => [row.route, row.publishedAt] as const),
    ["/porady", newest(articles)],
    ["/zespol", newest(team)],
    ["/testy", newest(tests)],
  ]);

  const dynamicEntries = [
    ...articles.map((row) => ({ path: `/porady/${row.slug}`, updatedAt: row.updatedAt })),
    // Only the indexable ones: a noindex page in the sitemap is a mixed signal.
    ...categories
      .filter((row) => row.count >= CATEGORY_INDEX_MIN)
      .map((row) => ({ path: articleCategoryHref(row.value), updatedAt: row.updatedAt })),
    ...team.map((row) => ({ path: `/zespol/${row.slug}`, updatedAt: row.updatedAt })),
    ...tests.map((row) => ({ path: `/testy/${row.slug}`, updatedAt: row.updatedAt })),
  ];

  return [
    ...STATIC_ROUTES.map((path) => {
      const date = lastModified.get(path);
      return { url: absoluteUrl(path), ...(date && { lastModified: date }) };
    }),
    ...dynamicEntries.map((row) => ({ url: absoluteUrl(row.path), lastModified: row.updatedAt })),
  ];
}
