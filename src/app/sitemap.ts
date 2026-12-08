import type { MetadataRoute } from "next";

import { articleCategoryHref, CATEGORY_INDEX_MIN } from "@/lib/article-categories";
import { getArticleSitemapEntries, getCategorySitemapEntries } from "@/lib/queries/articles";
import { getScreeningSitemapEntries } from "@/lib/queries/screening";
import { getTeamSitemapEntries } from "@/lib/queries/team";
import { OFFERS, offerHref } from "@/content/oferty";
import { absoluteUrl } from "@/lib/site-url";

/**
 * The admin actions revalidate it on publish, but that has been seen to miss
 * (the Esperal article, published Nov 3, 2026, was still absent hours later).
 * An hour costs one small query per crawl; a day keeps a new article out of
 * Google's queue for that long.
 */
export const revalidate = 3600;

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories, team, tests] = await Promise.all([
    getArticleSitemapEntries(),
    getCategorySitemapEntries(),
    getTeamSitemapEntries(),
    getScreeningSitemapEntries(),
  ]);

  const dynamic = [
    ...articles.map((row) => ({ path: `/porady/${row.slug}`, updatedAt: row.updatedAt })),
    // Only the indexable ones: a noindex page in the sitemap is a mixed signal.
    ...categories
      .filter((row) => row.count >= CATEGORY_INDEX_MIN)
      .map((row) => ({ path: articleCategoryHref(row.value), updatedAt: row.updatedAt })),
    ...team.map((row) => ({ path: `/zespol/${row.slug}`, updatedAt: row.updatedAt })),
    ...tests.map((row) => ({ path: `/testy/${row.slug}`, updatedAt: row.updatedAt })),
  ];

  // The static pages carry DB content too (latest article, team, FAQ), so the
  // newest edit anywhere is a fair "last modified" for them.
  const newest = dynamic.reduce<Date | undefined>(
    (max, row) => (!max || row.updatedAt > max ? row.updatedAt : max),
    undefined,
  );

  return [
    ...STATIC_ROUTES.map((path) => ({
      url: absoluteUrl(path),
      ...(newest && { lastModified: newest }),
    })),
    ...dynamic.map((row) => ({ url: absoluteUrl(row.path), lastModified: row.updatedAt })),
  ];
}
