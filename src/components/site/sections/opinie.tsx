import { Cta } from "@/components/site/ui/cta";
import { Reveal } from "@/components/site/ui/reveal";
import { Section } from "@/components/site/ui/section";
import { ReviewSourceLogo } from "@/components/site/ui/review-source-logo";
import {
  opinieDefaults,
  type OpinieContent,
  type Review,
  type ReviewSource,
} from "@/content/opinie";

/**
 * Reviews quoted from Google and osrodkiterapii.pl, each badged and linked to
 * its source. Removes itself when there is nothing to quote, like Zespół and
 * Artykuły.
 */
export function Opinie({
  content = opinieDefaults,
}: {
  content?: OpinieContent;
}) {
  if (content.reviews.length === 0) return null;

  const hasAggregate = content.rating != null && content.count != null;

  return (
    <Section
      id="opinie"
      tone="dark"
      index={content.index}
      label={content.eyebrow}
      title={content.title}
      lead={content.lead.map((paragraph, i) => (
        <span key={i} className={i > 0 ? "mt-4 block" : "block"}>
          {paragraph}
        </span>
      ))}
      action={
        content.sources.length > 0 ? (
          <span className="flex flex-wrap gap-x-8 gap-y-2">
            {content.sources.map((source) => (
              <Cta
                key={source.id}
                href={source.url}
                variant="quiet-on-dark"
                target="_blank"
                rel="noopener"
              >
                {source.name}
              </Cta>
            ))}
          </span>
        ) : undefined
      }
    >
      {/* The totals from both sources: Google's, then any source that has one. */}
      {hasAggregate && (
        <Reveal className="mb-gap flex flex-wrap items-baseline gap-x-[clamp(28px,4vw,56px)] gap-y-3 border-b lg:-mt-6 border-white/12 pb-[clamp(16px,1.8vw,24px)]">
          {[
            { key: "google", rating: content.rating ?? 0, label: `${content.count} opinii w Google` },
            ...content.sources
              .filter((source) => source.rating != null && source.count != null)
              .map((source) => ({
                key: source.id,
                rating: source.rating ?? 0,
                label: `${source.count} opinii na ${source.name}`,
              })),
          ].map((total) => (
            <span key={total.key} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-heading text-[clamp(26px,2.4vw,34px)] leading-none tracking-[-0.03em] tabular-nums text-on-dark">
                {total.rating.toFixed(1).replace(".", ",")}
              </span>
              <Stars rating={Math.round(total.rating)} />
              <span className="w-full text-meta text-on-dark-faint tab:w-auto">{total.label}</span>
            </span>
          ))}
        </Reveal>
      )}

      <div className="grid gap-gap [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {content.reviews.map((review, i) => (
          <ReviewCard
            key={review.author + review.date}
            review={review}
            source={content.sources.find((s) => s.id === review.source)}
            delay={i * 70}
          />
        ))}
      </div>

      <p className="mt-[clamp(18px,2vw,26px)] text-meta text-on-dark-faint">
        {content.sourceNote}
      </p>
    </Section>
  );
}

function ReviewCard({
  review,
  source,
  delay,
}: {
  review: Review;
  source?: ReviewSource;
  delay: number;
}) {
  return (
    <Reveal
      as="figure"
      delay={delay}
      className="m-0 flex min-w-0 flex-col gap-5 border border-white/12 bg-white/[0.045] p-card"
    >
      <div className="flex items-center justify-between gap-4">
        <Stars rating={review.rating} />
        {source && <SourceBadge source={source} />}
      </div>

      {/* Clamped so one long review doesn't stretch the row; the full text is
          behind the source badge. */}
      <blockquote className="m-0 flex-auto">
        <p className="line-clamp-6 text-pretty text-body text-on-dark-lead">
          „{review.body}”
        </p>
      </blockquote>

      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-white/12 pt-4 text-meta">
        <span className="text-on-dark">{review.author}</span>
        <time dateTime={review.date} className="text-on-dark-faint tabular-nums">
          {formatReviewDate(review.date)}
        </time>
      </figcaption>
    </Reveal>
  );
}

function SourceBadge({ source }: { source: ReviewSource }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener"
      aria-label={`Opinia w serwisie ${source.name} (otwiera się w nowej karcie)`}
      className="flex shrink-0 items-center gap-1.5 rounded-full bg-bone px-2.5 py-1 text-[12px] leading-none text-ink-900 transition-opacity hover:opacity-85"
    >
      <ReviewSourceLogo source={source.id} className="size-3.5" />
      <span>{source.name}</span>
    </a>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span
      className="flex items-center gap-1"
      role="img"
      aria-label={`Ocena ${rating} na 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          aria-hidden
          className={n <= rating ? "text-sage-300" : "text-on-dark-faint/35"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

/** "2026-07-18" → "lipiec 2026" — the month is enough, and the day is noise. */
function formatReviewDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("pl-PL", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
