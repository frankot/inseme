import Link from "next/link";
import type { ReactNode } from "react";

import { PromoTerms, StayPromo } from "@/components/site/promo/promo";
import { CallCta, PhoneNumber } from "@/components/site/ui/call-link";
import { Reveal } from "@/components/site/ui/reveal";
import { offerHref, type Offer, type OfferSection, type PriceItem } from "@/content/oferty";
import { stayPromo } from "@/content/promo";
import { cn } from "@/lib/utils";

/**
 * The pieces /cennik and /cennik/<slug> share: the offer cards, the price
 * card, the tariff rows and the sections an offer page is built from. The
 * look is the one the single-page /cennik had (Dec 2026), split up.
 */

export const TEXT_LINK = "text-sage-600 underline underline-offset-2 hover:text-sage-700";

/** Each band opens on the same rule and gap. */
export const BAND = "mt-section-sm border-t border-line-strong pt-[clamp(24px,3vw,40px)]";

/** Keeps "9 000 zł" and "2027 r." on one line: no break inside an amount or before "zł" or "r.". */
export const amounts = (text: string) => text.replace(/(\d) (?=\d{3}\b|zł|r\.)/g, "$1 ");

/** Whether the pre-Christmas price applies to this offer (`content/promo.ts`). */
const hasPromo = (offer: Offer) => offer.slug === stayPromo.offerSlug;

/** Priced on the phone, not on the page (`OfferPrice`, Dec 18, 2026). */
const onCall = (offer: Offer) => "onCall" in offer.price;

/** What stands where the amount would. */
const ASK_PRICE = "Zapytaj o cenę";

/**
 * The note over an offer: its own badge, or „Niższa cena do 1 stycznia” on the
 * stationary programme while that price runs. `render` gives it the look of
 * the place it sits in (the card's or the offer page's).
 */
export function OfferBadge({ offer, render }: { offer: Offer; render: (text: string) => ReactNode }) {
  const own = offer.badge ? render(offer.badge) : null;
  if (!hasPromo(offer)) return own;
  return <StayPromo fallback={own}>{render(stayPromo.label)}</StayPromo>;
}

/** One tariff line: what, the amount on the right, one sentence under it. */
export function PriceRow({ item }: { item: PriceItem }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1.5 border-t border-line-warm py-[clamp(14px,1.5vw,20px)]">
      <p className="text-body tracking-[-0.015em] text-ink-900">{item.title}</p>
      <div className="max-w-[10rem] text-right tab:row-span-2">
        {item.amount ? (
          <>
            <p className="whitespace-nowrap font-heading text-heading tabular-nums text-ink-900">
              {amounts(item.amount)}
            </p>
            {item.amountUnit && <p className="mt-1 text-meta text-ink-400">{item.amountUnit}</p>}
          </>
        ) : (
          <p className="text-meta text-ink-300">{item.noAmount}</p>
        )}
      </div>
      <div className="col-span-full max-w-[38em] tab:col-span-1">
        <p className="text-pretty text-meta text-ink-400">{amounts(item.body)}</p>
        {item.link && (
          <Link href={item.link.href} className={cn("mt-1.5 inline-block text-meta", TEXT_LINK)}>
            {item.link.label}
          </Link>
        )}
      </div>
    </li>
  );
}

/**
 * Offer cards: name, price and one line, the whole card a link to the
 * offer's page. The link is the name's, stretched over the card, so a card
 * priced on the phone can carry its own „Zadzwoń” link beside it (a link
 * inside a link is not allowed). On /cennik (`anchors`) each card keeps the
 * old one-page anchor as its id, so /cennik#konsultacja-dla-bliskich still
 * lands on it; elsewhere the ids would clash with the page's own sections.
 */
export function OfferCards({
  offers,
  headingLevel = 3,
  anchors = false,
}: {
  offers: readonly Offer[];
  headingLevel?: 2 | 3;
  anchors?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="m-0 grid list-none gap-[clamp(16px,2vw,28px)] p-0 tab:grid-cols-2 desk:grid-cols-3">
      {offers.map((offer) => (
        <li
          key={offer.slug}
          id={anchors ? offer.anchor : undefined}
          className="scroll-mt-[calc(var(--nav-h-sticky)+12px)]"
        >
          <div className="card-surface group relative flex h-full flex-col p-card transition-colors hover:bg-bone">
            <OfferBadge
              offer={offer}
              render={(text) => (
                <span className="mb-3 self-start border border-sage-300 px-2.5 py-1 text-eyebrow uppercase tracking-[0.16em] text-sage-700">
                  {text}
                </span>
              )}
            />
            <Heading className="font-heading text-heading text-ink-900 transition-colors group-hover:text-sage-700">
              <Link href={offerHref(offer.slug)} className="after:absolute after:inset-0">
                {offer.name}
              </Link>
            </Heading>
            <CardPrice offer={offer} />
            <p className="mt-4 max-w-[34em] text-pretty text-meta text-ink-400">{offer.short}</p>
            <span className="mt-auto flex flex-wrap items-baseline gap-x-6 gap-y-2 pt-5">
              {onCall(offer) && (
                // Above the stretched link, so the tap calls instead of opening the page.
                <span data-track="cennik-karta" className="relative z-10">
                  <CallCta variant="quiet" withNumber={false} className="text-meta" />
                </span>
              )}
              <span aria-hidden className="link-arrow text-meta text-sage-600 group-hover:text-sage-700">
                <span>{onCall(offer) ? "Szczegóły" : "Szczegóły i cena"}</span>
                <span>→</span>
              </span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * The card's price: the amount and its unit, or „Zapytaj o cenę” with the
 * number under it; on the stationary programme, while it runs, the
 * pre-Christmas terms too.
 */
function CardPrice({ offer }: { offer: Offer }) {
  const price = offer.price;
  if ("onCall" in price) {
    const ask = (promo: boolean) => (
      <div className="mt-4 border-t border-line pt-4">
        <p className="font-heading text-[clamp(30px,2.8vw,40px)] leading-none tracking-[-0.035em] text-ink-900">
          {ASK_PRICE}
        </p>
        {promo && <PromoTerms className="mt-2" />}
        <p className="mt-2 text-meta tabular-nums text-ink-400">
          <PhoneNumber /> · rozmowa nie zobowiązuje
        </p>
      </div>
    );
    return hasPromo(offer) ? <StayPromo fallback={ask(false)}>{ask(true)}</StayPromo> : ask(false);
  }
  return (
    <div className="mt-4 border-t border-line pt-4">
      <p className="whitespace-nowrap font-heading text-[clamp(30px,2.8vw,40px)] leading-none tracking-[-0.035em] tabular-nums text-ink-900">
        {amounts(price.amount)}
      </p>
      {price.unit && <p className="mt-2 text-meta text-ink-400">{amounts(price.unit)}</p>}
    </div>
  );
}

/** The price card's amount, unit and note, or „Zapytaj o cenę”, where to ask and a call button. */
function PriceCardAmount({ offer, promo = false }: { offer: Offer; promo?: boolean }) {
  const price = offer.price;
  if ("onCall" in price) {
    return (
      <>
        <p className="mt-3 text-balance font-heading text-[clamp(34px,3.2vw,46px)] leading-[1.02] tracking-[-0.035em] text-ink-900">
          {ASK_PRICE}
        </p>
        {promo && <PromoTerms className="mt-3" />}
        <p className="mt-3 max-w-[24em] text-pretty text-body text-ink-900">{price.note}</p>
        <div data-track="cennik-cena" className="mt-5">
          <CallCta />
        </div>
        <p className="mt-2 text-meta text-ink-400">Rozmowa jest bezpłatna i nie zobowiązuje.</p>
      </>
    );
  }
  return (
    <>
      {/*
        The column is 18rem: a range („1 700–2 200 zł”) or an „ok. …”
        amount does not fit at the full size, so it gets a smaller one and
        still stays on one line.
      */}
      <p
        className={cn(
          "mt-3 whitespace-nowrap font-heading leading-none tracking-[-0.035em] tabular-nums text-ink-900",
          price.amount.length > 9 ? "text-[clamp(28px,2.4vw,36px)]" : "text-[clamp(40px,4vw,58px)]",
        )}
      >
        {amounts(price.amount)}
      </p>
      {price.unit && <p className="mt-3 text-body text-ink-900">{amounts(price.unit)}</p>}
      {price.note && (
        <p className="mt-1.5 max-w-[24em] text-pretty text-meta text-ink-400">{amounts(price.note)}</p>
      )}
    </>
  );
}

/** The offer page's opening card: the price on the left, what it buys on the right. */
export function OfferPriceCard({ offer }: { offer: Offer }) {
  const twoColumns = offer.includes.length > 4;
  return (
    <Reveal
      as="article"
      className="card-surface grid gap-x-[clamp(32px,5vw,80px)] gap-y-8 p-card desk:[grid-template-columns:minmax(0,18rem)_minmax(0,1fr)]"
    >
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-eyebrow uppercase tracking-[0.2em] text-clay-600">Cena</p>
          {hasPromo(offer) ? (
            <StayPromo fallback={<PriceCardAmount offer={offer} />}>
              <PriceCardAmount offer={offer} promo />
            </StayPromo>
          ) : (
            <PriceCardAmount offer={offer} />
          )}
        </div>
        {offer.facts.length > 0 && (
          <dl className="m-0 border-t border-line">
            {offer.facts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-2.5">
                <dt className="text-eyebrow uppercase tracking-[0.16em] text-ink-300">{fact.label}</dt>
                <dd className="m-0 mt-1 text-pretty text-meta text-ink-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="min-w-0">
        <h2 className="mb-2.5 text-eyebrow uppercase tracking-[0.2em] text-clay-600">
          {offer.includesTitle}
        </h2>
        <ul
          className={cn(
            "m-0 grid list-none gap-x-[clamp(24px,3vw,48px)] p-0",
            twoColumns && "tab:grid-cols-2",
          )}
        >
          {offer.includes.map((line) => (
            <li key={line} className="flex gap-2.5 border-t border-line py-2.5 text-meta text-ink-500">
              <span aria-hidden className="mt-[7px] block h-px w-[9px] shrink-0 bg-clay-300" />
              <span className="first-letter:uppercase">{line}</span>
            </li>
          ))}
        </ul>
        {offer.includesNote && (
          <p className="mt-4 max-w-[46em] border-t border-line pt-4 text-pretty text-meta text-ink-400">
            {amounts(offer.includesNote)}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** The bands below the price card, in the order the offer lists them. */
export function OfferSections({ sections }: { sections: readonly OfferSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <Reveal
          key={section.title}
          id={section.id}
          className={cn(BAND, "scroll-mt-[calc(var(--nav-h-sticky)+12px)]")}
        >
          <SectionBody section={section} />
        </Reveal>
      ))}
    </>
  );
}

function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-[clamp(16px,2vw,26px)] grid items-end gap-x-16 gap-y-4 tab:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]">
      <h2 className="max-w-[18em] text-pretty font-heading text-display-sm text-ink-900">{title}</h2>
      {lead && <p className="max-w-[34em] text-pretty text-body text-ink-400">{amounts(lead)}</p>}
    </div>
  );
}

function SectionBody({ section }: { section: OfferSection }) {
  switch (section.kind) {
    case "text":
      return (
        <div className="grid gap-x-16 gap-y-4 tab:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)]">
          <h2 className="max-w-[18em] text-pretty font-heading text-display-sm text-ink-900">{section.title}</h2>
          <div className="space-y-4">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[36em] text-pretty text-body text-ink-500">
                {amounts(paragraph)}
              </p>
            ))}
            {section.links && section.links.length > 0 && (
              <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-arrow text-meta text-sage-600 hover:text-sage-700">
                      <span>{link.label}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      );
    case "points":
      return (
        <>
          <SectionHead title={section.title} lead={section.lead} />
          <ul className="m-0 grid list-none gap-x-[clamp(24px,3vw,56px)] p-0 tab:grid-cols-2">
            {section.items.map((item) => (
              <li key={item.title} className="border-t border-line-warm py-[clamp(14px,1.5vw,20px)]">
                <p className="mb-1.5 text-body tracking-[-0.015em] text-ink-900">{item.title}</p>
                <p className="max-w-[38em] text-pretty text-meta text-ink-400">{item.body}</p>
              </li>
            ))}
          </ul>
        </>
      );
    case "prices":
      return (
        <>
          <SectionHead title={section.title} lead={section.lead} />
          <ul className="m-0 max-w-[52em] list-none p-0">
            {section.items.map((item) => (
              <PriceRow key={item.title} item={item} />
            ))}
          </ul>
          {section.note && (
            <p className="mt-4 max-w-[46em] border-t border-line pt-4 text-pretty text-meta text-ink-500">
              {amounts(section.note)}
            </p>
          )}
        </>
      );
    case "table":
      return (
        <div className="grid gap-x-16 gap-y-6 desk:[grid-template-columns:minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="max-w-[16em] text-pretty font-heading text-display-sm text-ink-900">{section.title}</h2>
            {section.lead && (
              <p className="mt-4 max-w-[34em] text-pretty text-body text-ink-400">{amounts(section.lead)}</p>
            )}
          </div>
          <div className="min-w-0">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="pb-3">
                    <span className="sr-only">Porównanie</span>
                  </th>
                  {section.columns.map((column, i) => (
                    <th
                      key={column}
                      scope="col"
                      className={cn(
                        "px-[clamp(10px,1.4vw,20px)] pt-3 pb-3 align-bottom text-eyebrow font-normal uppercase leading-[1.4] tracking-[0.2em]",
                        i === 1 ? "bg-bone text-clay-600" : "text-ink-300",
                      )}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th scope="row" className="py-3 pr-3 align-top text-meta font-normal text-ink-400">
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={i}
                        className={cn(
                          "px-[clamp(10px,1.4vw,20px)] py-3 align-top text-meta tabular-nums tab:text-body",
                          i === 1 ? "bg-bone text-ink-900" : "text-ink-400",
                        )}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {section.note && (
              <p className="mt-4 max-w-[40em] text-pretty text-meta text-ink-300">{section.note}</p>
            )}
          </div>
        </div>
      );
  }
}
