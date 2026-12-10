import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SubpageLayout } from "@/components/site/chrome/subpage-layout";
import {
  BAND,
  OfferBadge,
  OfferCards,
  OfferPriceCard,
  OfferSections,
  TEXT_LINK,
  amounts,
} from "@/components/site/cennik/offer-ui";
import { CallbackForm } from "@/components/site/ui/callback-form";
import { Container } from "@/components/site/ui/container";
import { JsonLd } from "@/components/site/ui/json-ld";
import { Reveal } from "@/components/site/ui/reveal";
import { OFFERS, getOffer, offerHref } from "@/content/oferty";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

/** Every offer is known at build time; anything else under /cennik is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return OFFERS.map((offer) => ({ slug: offer.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) return {};
  return {
    title: { absolute: offer.metaTitle },
    description: offer.metaDescription,
    alternates: { canonical: offerHref(offer.slug) },
  };
}

/**
 * One offer: its price card (price, facts, what it includes), the bands that
 * answer the questions specific to it, a way to book or sign up, and the
 * neighbouring offers. Content: `src/content/oferty.ts`.
 */
export default async function OfferPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) notFound();

  const crumbs = [
    { label: "Strona główna", href: "/" },
    { label: "Cennik", href: "/cennik" },
    { label: offer.name },
  ];
  const related = offer.related
    .map((relatedSlug) => getOffer(relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <SubpageLayout eyebrow="Cennik" title={offer.title} lead={amounts(offer.lead)} breadcrumb={crumbs}>
      <JsonLd
        data={breadcrumbJsonLd([...crumbs.slice(0, -1), { label: offer.name, href: offerHref(offer.slug) }])}
      />
      <Container className="pb-section-lg">
        <OfferBadge
          offer={offer}
          render={(text) => (
            <p className="mb-[clamp(16px,2vw,24px)] inline-block border border-sage-300 px-3 py-1.5 text-eyebrow uppercase tracking-[0.16em] text-sage-700">
              {text}
            </p>
          )}
        />

        <OfferPriceCard offer={offer} />

        <OfferSections sections={offer.sections} />

        {/*
          Booking closes the offer: a heading beside the text and the form,
          tagged with the offer so the inbox shows what the request is about.
        */}
        <Reveal
          id="zapis"
          className={cn(
            BAND,
            "grid items-start gap-x-16 gap-y-4 scroll-mt-[calc(var(--nav-h-sticky)+12px)] tab:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]",
          )}
        >
          <h2 className="max-w-[16em] text-pretty font-heading text-display-sm text-ink-900">
            {offer.booking.title}
          </h2>
          <div className="flex flex-col items-start gap-[clamp(20px,2.2vw,30px)]">
            <p className="max-w-[34em] text-pretty text-body-lg text-ink-500">{amounts(offer.booking.body)}</p>
            <CallbackForm
              placement={offer.booking.placement}
              heading={offer.booking.formHeading}
              text={offer.booking.formText}
              submitLabel={offer.booking.submitLabel}
              headingLevel={3}
              className="w-full max-w-[34em]"
            />
          </div>
        </Reveal>

        {related.length > 0 && (
          <Reveal className={BAND}>
            <h2 className="mb-[clamp(16px,2vw,26px)] max-w-[18em] text-pretty font-heading text-display-sm text-ink-900">
              Inne formy pomocy
            </h2>
            <OfferCards offers={related} />
          </Reveal>
        )}

        <p className="mt-6 text-meta text-ink-400">
          <Link href="/cennik" className={TEXT_LINK}>
            Pełny cennik
          </Link>
        </p>
      </Container>
    </SubpageLayout>
  );
}
