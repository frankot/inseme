import Link from "next/link";
import type { ReactNode } from "react";

import { PromoSwitch } from "@/components/site/promo/promo-switch";
import { isStayPromoActive, stayPromo } from "@/content/promo";
import { cn } from "@/lib/utils";

/** No break inside an amount or before „zł” / „r.”. */
const nbsp = (text: string) => text.replace(/(\d) (?=\d{3}\b|zł|r\.)/g, "$1\u00a0");

/**
 * `children` while the pre-Christmas price runs, `fallback` (nothing by
 * default) after it — see `content/promo.ts`.
 */
export function StayPromo({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  // Rendered after the end: the promo is not even sent along in the page data.
  if (!isStayPromoActive()) return <>{fallback}</>;
  return <PromoSwitch initial promo={children} regular={fallback} />;
}

/**
 * The reduced price with the regular one struck through beside it, smaller
 * and grey: present, readable, not shouting. Screen readers hear „zamiast”.
 */
export function PromoAmount({
  className,
  priceClassName,
  regularClassName,
}: {
  className?: string;
  priceClassName?: string;
  regularClassName?: string;
}) {
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-[0.45em]", className)}>
      <span className={cn("whitespace-nowrap tabular-nums", priceClassName)}>{nbsp(stayPromo.price)}</span>
      <span className="sr-only">zamiast</span>
      <s
        className={cn(
          "whitespace-nowrap tabular-nums text-ink-300 decoration-[1px]",
          regularClassName ?? "text-[0.5em] tracking-normal",
        )}
      >
        {nbsp(stayPromo.regularPrice)}
      </s>
    </span>
  );
}

/** „Przy przyjęciu do 24 grudnia 2026 r.” and the Omnibus line, as two quiet lines. */
export function PromoTerms({ className }: { className?: string }) {
  return (
    <span className={cn("block text-pretty text-meta", className)}>
      <span className="block text-sage-700">{nbsp(stayPromo.condition)}</span>
      <span className="mt-0.5 block text-ink-300">{nbsp(stayPromo.lowestPrice)}</span>
    </span>
  );
}

/**
 * A slim note for pages that state the regular price in their copy (the
 * service pages' short answer, the homepage „Koszt i terminy”): the label,
 * „4 tygodnie w ośrodku” with both prices, the terms and a link to the offer.
 * A hairline in sage on the left, the page's own ground: it reads as part of
 * the page, not a sticker on it.
 */
export function PromoNotice({ className }: { className?: string }) {
  return (
    <StayPromo>
      <aside
        aria-label={stayPromo.label}
        className={cn("border-l-2 border-sage-600 bg-bone py-4 pr-5 pl-[clamp(16px,1.6vw,22px)]", className)}
      >
        <p className="text-eyebrow uppercase tracking-[0.2em] text-sage-700">{stayPromo.label}</p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 font-heading text-heading text-ink-900">
          <span>4 tygodnie w ośrodku:</span>
          <PromoAmount regularClassName="text-body font-sans" />
        </p>
        <PromoTerms className="mt-1.5" />
        <Link
          href={stayPromo.href}
          className="link-arrow mt-2.5 text-meta text-sage-600 transition-colors hover:text-sage-700"
        >
          <span>Program stacjonarny i cena</span>
          <span aria-hidden>→</span>
        </Link>
      </aside>
    </StayPromo>
  );
}
