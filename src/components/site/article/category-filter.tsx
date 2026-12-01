import Link from "next/link";

import { artykulyPageDefaults as copy } from "@/content/artykuly";
import {
  articleCategoryHref,
  articleCategoryInfo,
  type ArticleCategory,
} from "@/lib/article-categories";
import { cn } from "@/lib/utils";

/**
 * The row of categories over the article list. Plain links to real pages
 * (/porady and /porady/kategoria/<value>), not buttons that filter in the
 * browser: each filter is a URL Google can crawl and a reader can share, and
 * the row works with JavaScript off. Drawn like the gallery's pagination —
 * the current one filled, the rest outlined.
 */
export function CategoryFilter({
  categories,
  total,
  active = null,
  className,
}: {
  /** Categories with at least one published article, in the list's order. */
  categories: { value: ArticleCategory; count: number }[];
  /** Every published article, for "Wszystkie". */
  total: number;
  active?: ArticleCategory | null;
  className?: string;
}) {
  if (categories.length === 0) return null;

  return (
    <nav aria-label={copy.filterLabel} className={className}>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        <li>
          <FilterLink href="/porady" current={active === null} count={total}>
            {copy.filterAll}
          </FilterLink>
        </li>
        {categories.map(({ value, count }) => (
          <li key={value}>
            <FilterLink href={articleCategoryHref(value)} current={active === value} count={count}>
              {articleCategoryInfo(value)?.label ?? value}
            </FilterLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FilterLink({
  href,
  current,
  count,
  children,
}: {
  href: string;
  current: boolean;
  count: number;
  children: string;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      // The list keeps its place: a reader moving between filters stays at the row.
      scroll={false}
      className={cn(
        "flex h-9 items-center gap-2 px-3 text-meta transition-colors tab:h-10 tab:px-4",
        current
          ? "bg-ink-900 text-bone"
          : "border border-line-strong text-ink-600 hover:border-ink-900 hover:text-ink-900",
      )}
    >
      {children}
      <span className={cn("tabular-nums", current ? "text-bone/60" : "text-ink-300")}>
        {count}
      </span>
    </Link>
  );
}

/**
 * The article's categories above its title — links to each category page, so
 * a reader can go on to related texts and Google sees the same structure the
 * filter row draws.
 */
export function CategoryBadges({
  categories,
  className,
}: {
  categories: ArticleCategory[];
  className?: string;
}) {
  if (categories.length === 0) return null;

  return (
    <ul aria-label={copy.categoriesLabel} className={cn("m-0 flex list-none flex-wrap gap-2 p-0", className)}>
      {categories.map((value) => (
        <li key={value}>
          <Link
            href={articleCategoryHref(value)}
            className="inline-flex items-center border border-line-strong px-2.5 py-[5px] text-eyebrow uppercase tracking-[0.16em] text-ink-500 transition-colors hover:border-ink-900 hover:text-ink-900"
          >
            {articleCategoryInfo(value)?.label ?? value}
          </Link>
        </li>
      ))}
    </ul>
  );
}
