import { PromoAmount, PromoNotice, PromoTerms, StayPromo } from "@/components/site/promo/promo";
import { Cta } from "@/components/site/ui/cta";
import { Reveal } from "@/components/site/ui/reveal";
import { Section, type SectionTone } from "@/components/site/ui/section";
import type { KosztContent } from "@/content/home";
import { stayPromo } from "@/content/promo";

/** Keeps "18 000 zł" and "2027 r." on one line: no break inside an amount or before "zł" or "r.". */
const amounts = (text: string) => text.replace(/(\d) (?=\d{3}\b|zł|r\.)/g, "$1 ");

/**
 * The comparison's Insieme cost cell, with the pre-Christmas price when the
 * cell states the regular one („18 000 zł”, „18 000 zł za 4 tygodnie w
 * ośrodku”): the CMS text stays as it is and is right again after Christmas.
 */
function CostCell({ label, text }: { label: string; text: string }) {
  const regular = amounts(text);
  if (label !== "Koszt" || !text.startsWith(stayPromo.regularPrice)) return regular;
  const rest = text.slice(stayPromo.regularPrice.length);
  return (
    <StayPromo fallback={regular}>
      <PromoAmount regularClassName="text-meta" />
      {rest && amounts(rest)}
      <PromoTerms className="mt-1" />
    </StayPromo>
  );
}

/**
 * „Koszt i terminy” (Dec 8, 2026): what it costs, in the order a caller meets
 * it — a free call, a consultation, the stay — and how the private path
 * differs from NFZ, in four factual rows (art. 14: facts, no „lepiej”).
 * Straight after „W czym pomagamy”, in the slot the NFZ article used to hold:
 * the price was the first question on the phone and nowhere on the homepage.
 */
export function Koszt({
  content,
  id = "koszt-i-terminy",
  placement,
  promoNotice = true,
}: {
  content: KosztContent;
  /**
   * The pre-Christmas price note under the steps. Off on the service pages,
   * which carry it in their opening section already.
   */
  promoNotice?: boolean;
  /** The anchor; the service pages use their own. */
  id?: string;
  /** Sheet or ground, where a page alternates them (the intent pages). */
  placement?: { raised: boolean; tone: SectionTone };
}) {
  return (
    <Section
      id={id}
      {...placement}
      index={content.index}
      label={content.eyebrow}
      title={content.title}
      lead={content.lead}
      action={<Cta href={content.link.href}>{content.link.label}</Cta>}
    >
      <ol className="m-0 grid list-none gap-[clamp(16px,2vw,28px)] p-0 tab:grid-cols-3">
        {content.steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 60} className="card-surface flex flex-col p-card">
            <span className="text-eyebrow tabular-nums tracking-[0.2em] text-clay-400">
              {String(i + 1).padStart(2, "0")}
            </span>
            {/* Two lines reserved from a tablet up, so the three prices line up. */}
            <h3 className="mt-3 font-heading text-heading text-ink-900 tab:min-h-[2.4em]">{step.title}</h3>
            <div className="mt-4 border-t border-line pt-4">
              <p className="whitespace-nowrap font-heading text-[clamp(28px,2.6vw,38px)] leading-none tracking-[-0.035em] tabular-nums text-ink-900">
                {amounts(step.price)}
              </p>
              {step.priceNote && <p className="mt-2 text-meta text-ink-400">{step.priceNote}</p>}
            </div>
            <p className="mt-4 max-w-[34em] text-pretty text-meta text-ink-500">{amounts(step.body)}</p>
            {step.link && (
              <Cta href={step.link.href} className="mt-auto self-start pt-5">
                {step.link.label}
              </Cta>
            )}
          </Reveal>
        ))}
      </ol>

      {promoNotice && <PromoNotice className="mt-[clamp(16px,2vw,28px)] max-w-[40rem]" />}

      <Reveal className="mt-[clamp(32px,4vw,56px)] grid gap-x-16 gap-y-6 desk:[grid-template-columns:minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <h3 className="font-heading text-heading text-ink-900">{content.compareTitle}</h3>
          {content.compareNote && (
            <p className="mt-3 max-w-[30em] text-pretty text-meta text-ink-400">{content.compareNote}</p>
          )}
          <Cta href={content.nfzLink.href} className="mt-4">
            {content.nfzLink.label}
          </Cta>
        </div>
        <div className="min-w-0">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="pb-3">
                  <span className="sr-only">Porównanie</span>
                </th>
                <th
                  scope="col"
                  className="px-[clamp(10px,1.4vw,20px)] pb-3 align-bottom text-eyebrow font-normal uppercase tracking-[0.2em] text-ink-300"
                >
                  NFZ
                </th>
                <th
                  scope="col"
                  className="bg-bone px-[clamp(10px,1.4vw,20px)] pt-3 pb-3 align-bottom text-eyebrow font-normal uppercase tracking-[0.2em] text-clay-600"
                >
                  Insieme
                </th>
              </tr>
            </thead>
            <tbody>
              {content.compare.map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <th scope="row" className="py-3 pr-3 align-top text-meta font-normal text-ink-400">
                    {row.label}
                  </th>
                  <td className="px-[clamp(10px,1.4vw,20px)] py-3 align-top text-meta text-ink-400 tab:text-body">
                    {amounts(row.nfz)}
                  </td>
                  <td className="bg-bone px-[clamp(10px,1.4vw,20px)] py-3 align-top text-meta text-ink-900 tab:text-body">
                    <CostCell label={row.label} text={row.insieme} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}
