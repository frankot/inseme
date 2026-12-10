import type { Metadata } from "next";
import Link from "next/link";

import { SubpageLayout } from "@/components/site/chrome/subpage-layout";
import { BAND, OfferCards, PriceRow, TEXT_LINK, amounts } from "@/components/site/cennik/offer-ui";
import { StayPromo } from "@/components/site/promo/promo";
import { CallbackForm } from "@/components/site/ui/callback-form";
import { Container } from "@/components/site/ui/container";
import { Cta } from "@/components/site/ui/cta";
import { Reveal } from "@/components/site/ui/reveal";
import { SiteImage } from "@/components/site/ui/site-image";
import { KOSZT_ARTICLE_SLUG, cennikPageDefaults as copy } from "@/content/cennik";
import { OFFERS, OFFER_GROUPS } from "@/content/oferty";
import { getArticleBySlug } from "@/lib/queries/articles";
import { cn } from "@/lib/utils";

// The article card borrows the cost article's cover, which editors can change.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: { canonical: "/cennik" },
};

/** Old one-page anchors for whole groups, so /cennik#konsultacje still lands. */
const GROUP_ANCHORS: Record<string, string> = {
  leczenie: "leczenie",
  konsultacje: "konsultacje",
  inne: "przed-leczeniem",
};

/**
 * The price list in short (Dec 8, 2026): every offer as a card with its price
 * and one line, grouped as a reader asks — treatment, consultations, what
 * comes before treatment. Each card opens the offer's own page
 * (/cennik/<slug>), where the details, the booking form and the bands the
 * old one-page /cennik carried now live. The cards keep the old anchors
 * (#terapia, #konsultacja-dla-bliskich…), so links into the page still land.
 */
export default async function CennikPage() {
  const costArticle = await getArticleBySlug(KOSZT_ARTICLE_SLUG);
  const cover = costArticle?.cover ?? null;

  return (
    <SubpageLayout
      eyebrow={copy.eyebrow}
      title={copy.title}
      lead={
        <>
          <StayPromo fallback={amounts(copy.lead)}>{amounts(copy.leadPromo)}</StayPromo>
          <span className="mt-4 block text-body text-ink-900">{copy.freeCall}</span>
        </>
      }
      breadcrumb={[{ label: copy.breadcrumbHome, href: "/" }, { label: copy.breadcrumbLabel }]}
    >
      <Container className="pb-section-lg">
        {OFFER_GROUPS.map((group, i) => {
          const offers = OFFERS.filter((offer) => offer.group === group.id);
          if (offers.length === 0) return null;
          return (
            <Reveal
              key={group.id}
              as="section"
              id={GROUP_ANCHORS[group.id]}
              className={cn(i > 0 && BAND, "scroll-mt-[calc(var(--nav-h-sticky)+12px)]")}
            >
              <h2 className="mb-[clamp(16px,2vw,26px)] font-heading text-display-sm text-ink-900">
                {group.title}
              </h2>
              <OfferCards offers={offers} anchors />
            </Reveal>
          );
        })}

        <Reveal
          className={cn(
            BAND,
            "grid gap-x-[clamp(32px,5vw,80px)] gap-y-10 desk:[grid-template-columns:minmax(0,7fr)_minmax(0,5fr)]",
          )}
        >
          <div className="min-w-0">
            <h2 className="mb-[clamp(16px,2vw,26px)] font-heading text-display-sm text-ink-900">
              {copy.extrasTitle}
            </h2>
            <ul className="m-0 list-none p-0">
              {copy.extras.map((item) => (
                <PriceRow key={item.title} item={item} />
              ))}
            </ul>
          </div>
          <aside className="card-surface self-start p-card">
            <h2 className="mb-3 text-eyebrow uppercase tracking-[0.2em] text-clay-600">{copy.paymentTitle}</h2>
            <p className="text-pretty text-meta text-ink-500">{amounts(copy.paymentBody)}</p>
            <Link href={copy.paymentLink.href} className={cn("mt-3 inline-block text-meta", TEXT_LINK)}>
              {copy.paymentLink.label}
            </Link>
          </aside>
        </Reveal>

        <Reveal
          className={cn(
            BAND,
            "grid items-start gap-x-16 gap-y-4 tab:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]",
          )}
        >
          <h2 className="max-w-[16em] text-pretty font-heading text-display-sm text-ink-900">
            {copy.closingTitle}
          </h2>
          <div className="flex flex-col items-start gap-[clamp(20px,2.2vw,30px)]">
            <p className="max-w-[34em] text-pretty text-body-lg text-ink-500">{copy.closingBody}</p>
            <CallbackForm placement="cennik" headingLevel={3} className="w-full max-w-[34em]" />
          </div>
        </Reveal>

        {costArticle && (
          <Reveal className="mt-section-sm">
            <Link
              href={copy.articleHref}
              className={cn(
                "card-surface group grid overflow-hidden",
                cover && "tab:[grid-template-columns:minmax(0,5fr)_minmax(0,7fr)]",
              )}
            >
              {cover && (
                <div className="relative aspect-[3/2] overflow-hidden bg-stone tab:aspect-auto tab:min-h-[16rem]">
                  <SiteImage
                    src={cover.url}
                    alt={cover.altText ?? ""}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover saturate-[.92] transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
                  />
                </div>
              )}
              <div className="flex flex-col items-start justify-center gap-4 p-card">
                <span className="text-eyebrow uppercase tracking-[0.2em] text-clay-600">{copy.articleEyebrow}</span>
                <h2 className="max-w-[18em] text-pretty font-heading text-display-sm text-ink-900">
                  {costArticle.title}
                </h2>
                <p className="max-w-[34em] text-pretty text-body text-ink-400">{copy.articleBody}</p>
                <Cta as="span" className="mt-1">
                  {copy.articleLinkLabel}
                </Cta>
              </div>
            </Link>
          </Reveal>
        )}

        <p className="mt-5 max-w-[48em] text-pretty text-meta text-ink-400">
          {copy.nfzText}{" "}
          <Link href={copy.nfzHref} className={TEXT_LINK}>
            {copy.nfzLinkLabel}
          </Link>
          .
        </p>
      </Container>
    </SubpageLayout>
  );
}
