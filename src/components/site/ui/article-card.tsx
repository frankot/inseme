import Link from "next/link";
import { Fragment } from "react";

import { Cta } from "@/components/site/ui/cta";
import { Reveal } from "@/components/site/ui/reveal";
import { SiteImage } from "@/components/site/ui/site-image";
import { formatArticleDate } from "@/content/artykuly";
import { articleCategoryInfo } from "@/lib/article-categories";
import type { ArticleCardData } from "@/lib/queries/articles";
import { cn } from "@/lib/utils";

/**
 * One article, on the homepage teaser and on /porady alike. Follows the card
 * grammar the rest of the site uses — square corners, hairline borders, a cover
 * that drifts on hover, an arrow link that opens up.
 */
export function ArticleCard({
  article,
  delay = 0,
  sizes = "(max-width: 1023px) 100vw, 25vw",
  className,
  headingLevel = 3,
}: {
  article: ArticleCardData;
  delay?: number;
  sizes?: string;
  className?: string;
  /** h3 under a section heading; 2 on /porady, where the cards sit right under the h1. */
  headingLevel?: 2 | 3;
}) {
  const date = formatArticleDate(article.publishedAt);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <Reveal as="article" delay={delay} className={cn("min-w-0", className)}>
      <Link
        href={`/porady/${article.slug}`}
        className="card-surface group flex h-full flex-col"
      >
        <div className="relative aspect-[3/2] overflow-hidden bg-stone">
          {article.cover ? (
            <SiteImage
              src={article.cover.url}
              alt={article.cover.altText ?? ""}
              fill
              sizes={sizes}
              className="object-cover saturate-[.92] transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
            />
          ) : (
            // No cover yet: a hairline field rather than an empty grey rectangle.
            <span aria-hidden className="absolute inset-0 border-b border-line-strong bg-mist" />
          )}
        </div>

        {/*
          Topic, title, summary, then date and action — each in its own place
          and its own type, so nothing small reads like anything else: the
          topic in the accent colour above the title, the date in grey beside
          the arrow at the foot.
        */}
        <div className="flex flex-auto flex-col p-[clamp(18px,1.8vw,26px)]">
          {article.categories.length > 0 && (
            // Text, not links: the whole card is already one link to the article.
            // Each name stays whole; a line only breaks after a comma.
            <p className="mb-2.5 text-meta leading-[1.45] text-clay-600">
              {article.categories.map((value, i) => (
                <Fragment key={value}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">
                    {articleCategoryInfo(value)?.label ?? value}
                    {i < article.categories.length - 1 && ","}
                  </span>
                </Fragment>
              ))}
            </p>
          )}

          <Heading className="font-heading text-[clamp(18px,1.5vw,22px)] leading-[1.28] tracking-[-0.025em] text-ink-900">
            {article.title}
          </Heading>

          {article.excerpt && (
            <p className="mt-3 line-clamp-5 text-meta text-ink-400">{article.excerpt}</p>
          )}

          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
              {date && article.publishedAt && (
                <time dateTime={article.publishedAt} className="text-meta tabular-nums text-ink-300">
                  {date}
                </time>
              )}
              <Cta as="span" className="ml-auto">
                Czytaj
              </Cta>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
