import Link from "next/link";
import type { ReactNode } from "react";

import { PromoSwitch } from "@/components/site/promo/promo-switch";
import { CallCta } from "@/components/site/ui/call-link";
import { isStayPromoActive, stayPromo } from "@/content/promo";
import { cn } from "@/lib/utils";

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
 * „Cena niższa o ponad 20%” and „Przy przyjęciu do 24 grudnia 2026 r.”, as
 * two quiet lines in sage. No amounts (Dec 18, 2026): the price is on the phone.
 */
export function PromoTerms({ className }: { className?: string }) {
  return (
    <span className={cn("block text-pretty text-meta text-sage-700", className)}>
      <span className="block">{stayPromo.headline}</span>
      <span className="mt-0.5 block">{stayPromo.condition}</span>
    </span>
  );
}

/**
 * A slim note for the pages that talk about the stay (the service pages'
 * short answer, the homepage „Koszt i terminy”): the label, „4 tygodnie
 * w ośrodku: cena niższa o ponad 20%”, the terms, a call button and a link
 * to the offer. A hairline in sage on the left, the page's own ground: it
 * reads as part of the page, not a sticker on it.
 */
export function PromoNotice({ className }: { className?: string }) {
  const headline = stayPromo.headline.charAt(0).toLowerCase() + stayPromo.headline.slice(1);
  return (
    <StayPromo>
      <aside
        aria-label={stayPromo.label}
        data-track="promo-notice"
        className={cn("border-l-2 border-sage-600 bg-bone py-4 pr-5 pl-[clamp(16px,1.6vw,22px)]", className)}
      >
        <p className="text-eyebrow uppercase tracking-[0.2em] text-sage-700">{stayPromo.label}</p>
        <p className="mt-2 font-heading text-heading text-ink-900">4 tygodnie w ośrodku: {headline}</p>
        <p className="mt-1.5 text-pretty text-meta text-sage-700">
          {stayPromo.condition} {stayPromo.details}
        </p>
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <CallCta variant="quiet" className="text-meta" />
          <Link
            href={stayPromo.href}
            className="link-arrow text-meta text-sage-600 transition-colors hover:text-sage-700"
          >
            <span>Program stacjonarny</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </aside>
    </StayPromo>
  );
}
