import { SiteHeader } from "@/components/site/chrome/site-header";
import { Cta } from "@/components/site/ui/cta";
import { HeroCallback } from "@/components/site/ui/hero-callback";
import { SiteImage } from "@/components/site/ui/site-image";
import { WhatsAppIcon } from "@/components/site/ui/whatsapp-icon";
import {
  GOOGLE_BUSINESS_PROFILE_URL,
  heroDefaults,
  type HeroContent,
  type SiteContact,
} from "@/content/home";
import { opinieDefaults } from "@/content/opinie";

/** „5,0” — the Polish decimal comma. */
const ratingLabel = (rating: number) => rating.toFixed(1).replace(".", ",");

/**
 * The transparent header lives inside the hero so it sits on the photograph and
 * scrolls away with it; the compact bar it renders alongside is fixed.
 */
export function Hero({
  content = heroDefaults,
  contact,
}: {
  content?: HeroContent;
  contact: SiteContact;
}) {
  return (
    <section
      id="gora"
      data-track="hero"
      // A minimum, not a fixed height: on a phone the title, lead, button and
      // trust list run taller than 600px, and with a fixed height the overflow
      // was pushed up under the navbar. Now the hero grows instead.
      className="relative min-h-[var(--hero-h)] overflow-hidden bg-ink-950 tab:min-h-[min(100svh,var(--hero-max))]"
    >
      <div className="absolute inset-0 animate-slow-zoom">
        <SiteImage
          src={content.image.src}
          alt={content.image.alt}
          fill
          // The LCP element. Eager with high priority rather than `preload`:
          // Lighthouse (Dec 22, 2026) flagged the missing fetchpriority, and the
          // Next 16 docs advise these two over `preload`.
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_56%] saturate-[.84] brightness-[.94]"
        />
      </div>
      <div className="hero-scrim pointer-events-none absolute inset-0" />

      <SiteHeader contact={contact} />

      <div
        id="tresc"
        tabIndex={-1}
        className="relative mx-auto flex min-h-[var(--hero-h)] max-w-[1440px] flex-col justify-end tab:min-h-[min(100svh,var(--hero-max))] gap-[clamp(20px,1.5vw,24px)] px-gutter pt-[calc(var(--nav-h)+clamp(28px,5vh,64px))] pb-[calc(clamp(40px,5vw,72px)+var(--spacing-slab))] outline-none"
      >
        <div>
          {/*
            The eyebrow is part of the h1: it carries what the page is ("ośrodek
            terapii uzależnień", "pod Warszawą"), which the welcoming title does
            not. Same look as before — the spans keep the old <p>'s styles.
            On a phone it is only visually hidden (Dec 9, 2026: the hero looked
            cluttered): the words stay in the h1 for search and screen readers.
          */}
          <h1>
            <span className="mb-[clamp(18px,2vw,28px)] flex items-center gap-3.5 font-sans text-eyebrow font-normal uppercase tracking-[0.22em] text-on-dark-lead text-shadow-nav max-tab:sr-only">
              <span
                aria-hidden
                className="block h-px w-[26px] shrink-0 bg-on-dark-lead/60"
              />
              <span>{content.eyebrow}</span>
            </span>
            <span className="block max-w-[9.4em] text-balance font-heading text-display-xl text-bone">
              {content.title}
            </span>
          </h1>
          {content.rpwdl && (
            <p className="mt-[clamp(16px,2.2vw,26px)]  font-heading text-[clamp(12.5px,1vw,15px)] leading-snug text-on-dark-muted">
              {content.rpwdl.statement && (
                <>
                  {content.rpwdl.statement}
                  <br />
                </>
              )}
              {content.rpwdl.label}:{" "}
              <span className="tabular-nums  text-on-dark-sage-2">
                {content.rpwdl.number}
              </span>
            </p>
          )}
        </div>

        {/* The rule spans half the width, from the left edge the text starts on. */}
        <div className="relative flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pt-[clamp(20px,2.5vw,32px)] before:absolute before:left-0 before:top-0 before:h-px before:w-1/2 before:bg-bone/20 desk:pt-10">
          <p className="max-w-[27em] text-lead text-on-dark-lead">
            {content.lead}
          </p>
          {/*
            The ways to get in touch, as one block. First row: the call — it
            takes most of the homepage's taps — and WhatsApp beside it at the
            same height. Second row, quieter: the callback (a centred modal, so
            the hero keeps its height) and the Google rating, split by a hairline.
          */}
          <div className="flex w-full flex-col gap-4 tab:w-auto">
            <div className="flex items-stretch gap-2.5">
              <Cta
                href={`tel:${contact.phoneHref}`}
                variant="light"
                className="grow justify-between gap-6 tabular-nums tab:grow-0"
              >
                Zadzwoń: {contact.phone}
              </Cta>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Napisz na WhatsAppie"
                title="Napisz na WhatsAppie"
                // Square, the call button's height: its 2 × 15px padding plus one
                // line of body text.
                className="flex size-[calc(var(--text-body)*var(--text-body--line-height)+30px)] shrink-0 items-center justify-center border border-bone/35 text-bone transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <WhatsAppIcon className="size-[28px]" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <HeroCallback className="text-meta" />
              {opinieDefaults.rating !== null && opinieDefaults.count !== null && (
                <>
                  <span aria-hidden className="hidden h-3.5 w-px bg-bone/25 min-[400px]:block" />
                  <a
                    href={GOOGLE_BUSINESS_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-meta text-on-dark-lead transition-colors hover:text-bone"
                  >
                    <span aria-hidden className="text-sage-300">★</span>
                    <span className="tabular-nums">
                      {ratingLabel(opinieDefaults.rating)} w Google · {opinieDefaults.count} opinii
                    </span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

        {/*
          The facts strip: what a caller asks first, in a few words each, each
          on its green dot. Two columns on a phone, one row from a tablet up.
          On a phone an odd last fact takes both columns, centred, instead of
          sitting alone under the left one, and a half-width hairline (the one
          under the RPWDL line) parts the facts from the call block above.
        */}
        {content.trust.length > 0 && (
          <ul className="relative m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2.5 p-0 text-meta text-on-dark max-tab:pt-5 max-tab:before:absolute max-tab:before:left-0 max-tab:before:top-0 max-tab:before:h-px max-tab:before:w-1/2 max-tab:before:bg-bone/20 tab:flex tab:flex-wrap tab:gap-x-[clamp(22px,2.6vw,40px)] tab:gap-y-2">
            {content.trust.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 max-tab:last:odd:col-span-2 max-tab:last:odd:justify-center"
              >
                <span aria-hidden className="block size-[5px] shrink-0 bg-sage-300" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[calc(var(--spacing-slab)+14px)] left-1/2 animate-cue text-sm text-bone"
      >
        ↓
      </span>
    </section>
  );
}
