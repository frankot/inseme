import Link from "next/link";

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
}: {
  article: ArticleCardData;
  delay?: number;
  sizes?: string;
  className?: string;
}) {
  const date = formatArticleDate(article.publishedAt);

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

        <div className="flex flex-auto flex-col p-[clamp(18px,1.8vw,26px)]">
          {date && (
            <span className="mb-2.5 text-eyebrow uppercase tracking-[0.18em] text-clay-600">
              {date}
            </span>
          )}
          {article.categories.length > 0 && (
            // Text, not links: the whole card is already one link to the article.
            // A marker before every name rather than dots between them, so a
            // wrapped line starts the same way as the first.
            <p className="-mt-1 mb-3 flex flex-wrap gap-x-3 gap-y-1.5 text-eyebrow uppercase leading-none tracking-[0.16em] text-ink-400">
              {article.categories.map((value) => (
                <span key={value} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span aria-hidden className="size-[4px] shrink-0 bg-clay-400" />
                  {articleCategoryInfo(value)?.label ?? value}
                </span>
              ))}
            </p>
          )}

          <h3 className="font-heading text-[clamp(18px,1.5vw,22px)] leading-[1.28] tracking-[-0.025em] text-ink-900">
            {article.title}
          </h3>

          {article.excerpt && (
            <p className="mt-3 line-clamp-5 text-meta text-ink-400">{article.excerpt}</p>
          )}

          <Cta as="span" className="mt-auto pt-5">
            Czytaj
          </Cta>
        </div>
      </Link>
    </Reveal>
  );
}
