import "server-only";

import { and, desc, eq, ne } from "drizzle-orm";

import { db } from "@/db";
import { articles, type ArticleSource, type TeamMember } from "@/db/schema";
import {
  ARTICLE_CATEGORY_VALUES,
  sortArticleCategories,
  type ArticleCategory,
} from "@/lib/article-categories";
import type { Block } from "@/lib/blocks";
import { toMediaSummary } from "@/lib/media-summary";
import type { MediaSummary } from "@/lib/media-types";

/**
 * Read side of `articles` for the public site. The admin panel queries the
 * table directly because it needs drafts; everything here is published-only
 * (bar `getArticleForPreview`, which the draft preview reads) and
 * newest first — the poradnik is chronological, unlike the team or the FAQ,
 * which editors order by hand.
 */

/** What a card needs: no body, so a list never carries every article's blocks. */
export type ArticleCardData = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  publishedAt: string | null;
  cover: MediaSummary | null;
  /** Known values only, in the list's order. */
  categories: ArticleCategory[];
};

/** The team member who reviewed an article, as the byline shows them. */
export type ArticleReviewer = {
  name: string;
  role: string | null;
  qualifications: string | null;
  photo: MediaSummary | null;
  /** Null while their profile is a draft — no link to a page that 404s. */
  slug: string | null;
};

/** The article page adds the block body and the review trail. */
export type ArticleDetail = ArticleCardData & {
  body: Block[];
  sources: ArticleSource[];
  /** Who checked it: the team member's name, else the free-text field. */
  reviewerName: string | null;
  reviewer: ArticleReviewer | null;
  /** Who it was written with, as one sentence for the foot of the article. */
  contributionNote: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  updatedAt: string;
};

const publishedOnly = eq(articles.status, "published");
const newestFirst = [desc(articles.publishedAt), desc(articles.createdAt)] as const;

type Row = typeof articles.$inferSelect & {
  coverImage: Parameters<typeof toMediaSummary>[0] | null;
};

type DetailRow = Row & {
  reviewer:
    | (TeamMember & { photo: Parameters<typeof toMediaSummary>[0] | null })
    | null;
};

/** What every detail query loads alongside the article. */
const detailWith = { coverImage: true, reviewer: { with: { photo: true } } } as const;

function toCard(row: Row): ArticleCardData {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    // Dates cross the server → client boundary as ISO strings, like media rows.
    publishedAt: row.publishedAt?.toISOString() ?? null,
    cover: row.coverImage ? toMediaSummary(row.coverImage) : null,
    categories: sortArticleCategories(row.categories),
  };
}

/** Everything published, for /porady. */
export async function getPublishedArticles(): Promise<ArticleCardData[]> {
  const rows = await db.query.articles.findMany({
    where: publishedOnly,
    orderBy: [...newestFirst],
    with: { coverImage: true },
  });
  return rows.map(toCard);
}

/** The homepage teaser — the newest few. */
export async function getLatestArticles(limit = 4): Promise<ArticleCardData[]> {
  const rows = await db.query.articles.findMany({
    where: publishedOnly,
    orderBy: [...newestFirst],
    limit,
    with: { coverImage: true },
  });
  return rows.map(toCard);
}

function toDetail(row: DetailRow): ArticleDetail {
  const reviewer = row.reviewer;
  return {
    ...toCard(row),
    body: row.body,
    sources: row.sources,
    reviewerName: reviewer?.name ?? row.authorReviewer,
    reviewer: reviewer
      ? {
          name: reviewer.name,
          role: reviewer.role,
          qualifications: reviewer.qualifications,
          photo: reviewer.photo ? toMediaSummary(reviewer.photo) : null,
          slug: reviewer.status === "published" ? reviewer.slug : null,
        }
      : null,
    contributionNote: row.contributionNote,
    metaTitle: row.metaTitle,
    metaDescription: row.metaDescription,
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** One article, or null when the slug is unknown or the row is still a draft. */
export async function getArticleBySlug(slug: string): Promise<ArticleDetail | null> {
  const row = await db.query.articles.findFirst({
    where: and(publishedOnly, eq(articles.slug, slug)),
    with: detailWith,
  });
  return row ? toDetail(row) : null;
}

/**
 * One article by id whatever its status — the share-by-link preview of a
 * draft (/podglad/artykuly/[id]), the one reader here that may see drafts.
 * `published` lets it forward to /porady once the draft goes live.
 */
export async function getArticleForPreview(
  id: string,
): Promise<(ArticleDetail & { published: boolean }) | null> {
  const row = await db.query.articles.findFirst({
    where: eq(articles.id, id),
    with: detailWith,
  });
  return row ? { ...toDetail(row), published: row.status === "published" } : null;
}

/** One published article by id — the homepage's picked read-in. */
export async function getPublishedArticleById(id: string): Promise<ArticleDetail | null> {
  const row = await db.query.articles.findFirst({
    where: and(publishedOnly, eq(articles.id, id)),
    with: detailWith,
  });
  return row ? toDetail(row) : null;
}

/** The newest article with its body, for the homepage's read-in. */
export async function getLatestArticle(): Promise<ArticleDetail | null> {
  const row = await db.query.articles.findFirst({
    where: publishedOnly,
    orderBy: [...newestFirst],
    with: detailWith,
  });
  return row ? toDetail(row) : null;
}

/** Slugs alone, for `generateStaticParams`. */
export async function getArticleSlugs(): Promise<string[]> {
  const rows = await db
    .select({ slug: articles.slug })
    .from(articles)
    .where(publishedOnly)
    .orderBy(...newestFirst);
  return rows.map((row) => row.slug);
}

/**
 * How many published articles each category has, in the list's order, empty
 * ones left out — the filter row shows only categories that lead somewhere.
 */
export function countCategories(
  cards: readonly Pick<ArticleCardData, "categories">[],
): { value: ArticleCategory; count: number }[] {
  return ARTICLE_CATEGORY_VALUES.map((value) => ({
    value,
    count: cards.filter((card) => card.categories.includes(value)).length,
  })).filter((entry) => entry.count > 0);
}

/** Per category: how many published articles, and the newest edit among them (sitemap). */
export async function getCategorySitemapEntries(): Promise<
  { value: ArticleCategory; count: number; updatedAt: Date }[]
> {
  const rows = await db
    .select({ categories: articles.categories, updatedAt: articles.updatedAt })
    .from(articles)
    .where(publishedOnly);
  return ARTICLE_CATEGORY_VALUES.flatMap((value) => {
    const inCategory = rows.filter((row) => row.categories.includes(value));
    if (inCategory.length === 0) return [];
    const updatedAt = inCategory.reduce(
      (max, row) => (row.updatedAt > max ? row.updatedAt : max),
      inCategory[0].updatedAt,
    );
    return [{ value, count: inCategory.length, updatedAt }];
  });
}

/** Slug and last edit, for the sitemap. */
export async function getArticleSitemapEntries(): Promise<{ slug: string; updatedAt: Date }[]> {
  return db
    .select({ slug: articles.slug, updatedAt: articles.updatedAt })
    .from(articles)
    .where(publishedOnly);
}

/** Three more to read at the foot of an article, never the one being read. */
export async function getRelatedArticles(slug: string, limit = 3): Promise<ArticleCardData[]> {
  const rows = await db.query.articles.findMany({
    where: and(publishedOnly, ne(articles.slug, slug)),
    orderBy: [...newestFirst],
    limit,
    with: { coverImage: true },
  });
  return rows.map(toCard);
}
