"use client";

import { useRef } from "react";

import { useSiteContact } from "@/components/site/chrome/site-settings";
import { useContactPath } from "@/components/site/ui/contact-path";
import { Cta } from "@/components/site/ui/cta";
import { HeroCallback } from "@/components/site/ui/hero-callback";
import { Reveal } from "@/components/site/ui/reveal";
import { Section } from "@/components/site/ui/section";
import {
  pierwszyKontaktDefaults,
  type ContactPath,
  type PierwszyKontaktContent,
  type SiteContact,
} from "@/content/home";
import { cn } from "@/lib/utils";

/** The sage rule belongs to the patient's card, the clay one to the family's. */
const ACCENTS: Record<ContactPath["id"], string> = {
  self: "border-t-sage-600",
  family: "border-t-clay-300",
};

/**
 * The two paths, named in a few words for the phone toggle. The ids are fixed
 * (the titles are editable in the CMS), so the short names hang off them.
 */
const SHORT_LABELS: Record<ContactPath["id"], string> = {
  self: "Dla siebie",
  family: "Dla bliskiej osoby",
};

/**
 * Section 01: pick which of the two you are, then read what happens after the
 * call. This was two sections — a fork with its own promises and CTAs, and a
 * separate run of steps behind a second tab bar — which put two differently
 * styled tablists on one piece of state and said the same thing twice.
 *
 * The cards are deliberately unequal: the self card takes the wider column and
 * is selected on arrival, because most people who ring are ringing about
 * themselves. The family card sits beside it as a visible alternative rather
 * than a choice the visitor has to make before anything will read.
 *
 * On a phone the two cards would stack a screen apart, and the second read as
 * just more page rather than the other option. There the same tabs become a
 * two-part toggle under a question, with the chosen path's description below.
 */
export function PierwszyKontakt({
  content = pierwszyKontaktDefaults,
  contact: contactProp,
}: {
  content?: PierwszyKontaktContent;
  contact?: SiteContact;
}) {
  const siteContact = useSiteContact();
  const contact = contactProp ?? siteContact;
  const { path, setPath } = useContactPath();
  const tabsRef = useRef<HTMLDivElement>(null);
  const active = content.paths.find((item) => item.id === path) ?? content.paths[0];

  /** ← → walk the two cards, as a tablist is expected to. */
  function onKeyDown(event: React.KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = content.paths.findIndex((item) => item.id === active.id);
    const next =
      content.paths[(index + step + content.paths.length) % content.paths.length];
    setPath(next.id);
    tabsRef.current?.querySelector<HTMLButtonElement>(`#sciezka-${next.id}`)?.focus();
  }

  return (
    <Section
      id="pierwszy-kontakt"
      index={content.index}
      label={content.eyebrow}
      title={active.title}
      lead={active.lead}
      // Both paths' leads run to five lines at the desktop column width; without
      // the reservation the shorter one drags the steps up the page the moment
      // the visitor switches path.
      leadMinLines={5}
      // The fork comes first, before the numeral and the heading: the masthead
      // is written in the second person and cannot say anything until it knows
      // who it is addressing.
      above={
        <div className="mb-[clamp(34px,3.8vw,60px)]">
          <p className="mb-3 text-meta uppercase tracking-[0.14em] text-ink-400 tab:hidden">
            Dla kogo szukasz pomocy?
          </p>
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Dla kogo szukasz pomocy"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 tab:gap-gap tab:[grid-template-columns:minmax(0,1.25fr)_minmax(0,1fr)]"
          >
            {content.paths.map((card, i) => (
              // On a phone the halves share a border, so they read as one control.
              <Reveal
                key={card.id}
                delay={i * 80}
                className={cn("min-w-0", i > 0 && "-ml-px tab:ml-0")}
              >
                <PathCard
                  card={card}
                  selected={card.id === active.id}
                  onSelect={() => setPath(card.id)}
                />
              </Reveal>
            ))}
          </div>
          <p
            key={active.id}
            className="mt-4 animate-step-in text-pretty text-body text-ink-400 tab:hidden"
          >
            {active.cardBody}
          </p>
        </div>
      }
    >
      <div
        key={active.id}
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`sciezka-${active.id}`}
        className="animate-step-in"
      >
        {/* The three promises: the trust hit, before the process detail. */}
        <ul className="m-0 mt-[clamp(28px,3.2vw,44px)] grid list-none gap-x-[clamp(24px,3vw,56px)] gap-y-0 p-0 tab:grid-cols-3">
          {active.points.map((point) => (
            <li
              key={point.title}
              className="border-t border-line-warm py-[clamp(14px,1.5vw,20px)]"
            >
              <p className="mb-1.5 text-body tracking-[-0.015em] text-ink-900">
                {point.title}
              </p>
              <p className="text-pretty text-meta text-ink-400">{point.body}</p>
            </li>
          ))}
        </ul>

        {/* Rules between the steps only: the run needs no lid and no floor — the
            band's own padding already says where it starts and stops. */}
        <ol className="m-0 mt-[clamp(28px,3.2vw,44px)] list-none p-0">
          {active.steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.index}
              delay={i * 60}
              className="grid grid-cols-[minmax(0,4.5em)_minmax(0,1fr)] gap-x-[clamp(20px,3vw,56px)] gap-y-5 border-b border-line-strong py-[clamp(24px,2.6vw,38px)] last:border-b-0 tab:grid-cols-[minmax(0,4.5em)_minmax(0,1fr)_minmax(0,1.35fr)]"
            >
              <span className="font-heading text-[clamp(26px,2.6vw,38px)] font-light leading-[.9] tracking-[-0.04em] tabular-nums text-clay-300">
                {step.index}
              </span>
              <div>
                {step.when && (
                  <span className="mb-2 block text-eyebrow leading-[1.6] uppercase tracking-[0.2em] text-clay-600">{step.when}</span>
                )}
                <h3 className="text-[clamp(20px,1.8vw,26px)] leading-[1.2] tracking-[-0.026em] text-ink-900">
                  {step.title}
                </h3>
              </div>
              <p className="col-start-2 text-pretty text-body text-ink-400 tab:col-start-3">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>

        {/*
          The family path ends on the one paid step meant for relatives: the
          consultation, with its price, a link to its page and the same
          callback modal as the hero. Most people who ring do so for someone
          else, and this path offered them nothing to book.
        */}
        {active.id === "family" && content.familyOffer && (
          <Reveal className="card-surface mt-[clamp(24px,2.6vw,36px)] grid gap-x-[clamp(28px,4vw,64px)] gap-y-5 p-card tab:[grid-template-columns:minmax(0,1fr)_minmax(0,1.5fr)]">
            <div>
              <h3 className="font-heading text-heading text-ink-900">{content.familyOffer.title}</h3>
              <p className="mt-3 whitespace-nowrap font-heading text-[clamp(28px,2.6vw,38px)] leading-none tracking-[-0.035em] tabular-nums text-ink-900">
                {content.familyOffer.price.replace(/(\d) (?=\d{3}\b|zł)/g, "$1\u00a0")}
              </p>
              <p className="mt-2 text-meta text-ink-400">{content.familyOffer.priceNote}</p>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="max-w-[36em] text-pretty text-body text-ink-500">{content.familyOffer.body}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Cta href={content.familyOffer.link.href}>{content.familyOffer.link.label}</Cta>
                <HeroCallback
                  label={content.familyOffer.callbackLabel}
                  placement="pierwszy-kontakt-bliscy"
                  className="text-body text-sage-600 hover:text-sage-700"
                />
              </div>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-[clamp(24px,2.6vw,36px)] flex flex-wrap items-center gap-x-8 gap-y-4">
          <Cta href={`tel:${contact.phoneHref}`} variant="solid">
            {active.ctaLabel}
          </Cta>
          <Cta href={active.secondaryHref}>{active.secondaryLabel}</Cta>
          {active.note && (
            <span className="text-meta text-ink-300">{active.note}</span>
          )}
        </Reveal>
      </div>
    </Section>
  );
}

function PathCard({
  card,
  selected,
  onSelect,
}: {
  card: ContactPath;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      id={`sciezka-${card.id}`}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={`panel-${card.id}`}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      className={cn(
        "group relative flex h-full w-full flex-col border border-t-2 transition-colors",
        // Phone: one half of the toggle. From `tab` up: the full card.
        "min-h-[60px] items-center justify-center px-3 py-3.5 text-center",
        "tab:min-h-0 tab:items-stretch tab:justify-start tab:gap-[14px] tab:p-card tab:text-left",
        ACCENTS[card.id],
        selected
          ? "z-10 border-ink-900 bg-ink-900"
          : "card-surface border-t-2 hover:bg-cream",
      )}
    >
      <span className="flex items-center gap-2.5 tab:hidden">
        <span
          aria-hidden
          className={cn(
            "block size-[9px] shrink-0 border transition-colors",
            selected ? "border-sage-300 bg-sage-300" : "border-clay-400",
          )}
        />
        <span
          className={cn(
            "text-balance font-heading text-[17px] leading-[1.2] tracking-[-0.01em]",
            selected ? "text-on-dark" : "text-ink-900",
          )}
        >
          {SHORT_LABELS[card.id]}
        </span>
      </span>

      <span className="hidden tab:contents">
        <span
          className={cn(
            "text-pretty font-heading text-heading",
            selected ? "text-on-dark" : "text-ink-900",
          )}
        >
          {card.cardTitle}
        </span>
        <span
          className={cn(
            "max-w-[26em] text-pretty text-body",
            selected ? "text-on-dark-sage-2" : "text-ink-400",
          )}
        >
          {card.cardBody}
        </span>

        <span
          className={cn(
            "mt-auto flex items-center gap-2.5 border-t pt-[clamp(14px,1.4vw,20px)] text-body transition-colors",
            selected
              ? "border-white/15 text-on-dark-sage"
              : "border-line text-sage-600 group-hover:text-sage-700",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "block size-[9px] border transition-colors",
              selected ? "border-sage-300 bg-sage-300" : "border-clay-400",
            )}
          />
          <span>{selected ? card.selectedLabel : card.chooseLabel}</span>
        </span>
      </span>
    </button>
  );
}
