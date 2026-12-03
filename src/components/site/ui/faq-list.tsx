"use client";

import { useEffect, useMemo, useState } from "react";

import { track } from "@/lib/analytics";
import type { FaqEntry } from "@/lib/queries/faq";
import { slugify } from "@/lib/slug";
import { cn } from "@/lib/utils";

/**
 * One readable anchor per question ("Czy mogę mieć telefon?" →
 * `czy-moge-miec-telefon`), so an article or a search result can point at a
 * single answer: /faq#czy-moge-miec-telefon opens it.
 */
function questionAnchors(items: FaqEntry[]): string[] {
  const seen = new Map<string, number>();
  return items.map((item) => {
    const base = slugify(item.question) || `pytanie-${item.id}`;
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  });
}

/**
 * The accordion itself, without any section chrome around it.
 *
 * The homepage wraps it in a `Section` with a sticky heading column; /faq
 * puts it straight under the page intro, which already carries the heading.
 * Keeping the list separate is what stops the full page from printing the same
 * title twice.
 *
 * Each question is a heading wrapping its button (the WAI accordion pattern),
 * so the page outline lists the questions. Under a section's h2 they are h3;
 * /faq, where the page title is the h1, passes 2.
 */
export function FaqList({
  items,
  /** Which row starts open. `null` opens none. */
  initialOpen = 0,
  headingLevel = 3,
}: {
  items: FaqEntry[];
  initialOpen?: number | null;
  headingLevel?: 2 | 3;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpen);
  const anchors = useMemo(() => questionAnchors(items), [items]);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  // A link to /faq#<question> opens that answer, on arrival and on in-page jumps.
  useEffect(() => {
    function openFromHash() {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const index = hash ? anchors.indexOf(hash) : -1;
      if (index === -1) return;
      setOpenIndex(index);
      document.getElementById(hash)?.scrollIntoView({ block: "start" });
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [anchors]);

  return (
    <>
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div
            key={item.id}
            id={anchors[i]}
            className="scroll-mt-[calc(var(--nav-h-sticky)+12px)] border-b border-line-strong"
          >
            <Heading>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-${item.id}`}
                onClick={() => {
                  // Opening only; the question is site copy, not visitor input.
                  if (!open) track("faq_open", { faq_question: item.question });
                  setOpenIndex(open ? null : i);
                }}
                className={cn(
                  "flex w-full items-baseline justify-between gap-5 py-[clamp(18px,1.9vw,24px)] text-left transition-colors",
                  open ? "text-ink-900" : "text-ink-900 hover:text-sage-600",
                )}
              >
                <span className="font-heading text-[clamp(17.5px,1.55vw,21px)] leading-[1.32] tracking-[-0.022em]">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className="relative mt-[5px] size-[13px] shrink-0 text-clay-400"
                >
                  <span className="absolute top-1.5 left-0 block h-px w-[13px] bg-current" />
                  <span
                    className={cn(
                      "absolute top-0 left-1.5 block h-[13px] w-px bg-current transition-transform duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)]",
                      open && "rotate-90",
                    )}
                  />
                </span>
              </button>
            </Heading>

            {/* Always mounted so it can animate: the grid row eases between
                0fr and 1fr, which tracks the answer's real height. `inert`
                keeps a closed answer's links out of the tab order. */}
            <div
              id={`faq-${item.id}`}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                {/* Sanitised on write by `sanitizeRichText` in the save action.
                    Not the `rich-text` utility: answers sit inside an accordion
                    and read at body size, not article size. */}
                <div
                  className="max-w-[38em] text-pretty pr-[clamp(24px,3vw,60px)] pb-[clamp(22px,2.2vw,28px)] text-body text-ink-400 [&_a]:text-sage-600 [&_a]:underline [&_a]:underline-offset-2 [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_strong]:text-ink-900 [&_ul]:list-disc [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: item.answer }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
