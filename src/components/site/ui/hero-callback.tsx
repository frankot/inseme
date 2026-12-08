"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CallbackForm } from "@/components/site/ui/callback-form";
import { cn } from "@/lib/utils";

/**
 * „Poproś o telefon” in the homepage hero (Dec 8, 2026): one quiet line under
 * the call button that opens the callback form in a centred modal over a
 * dimmed, blurred page, so the hero never changes height. It fades and lifts
 * in, closes on ×, Escape or a click on the backdrop, locks the page scroll
 * while open, moves focus into the form and back to the button on close.
 * Requests are tagged by `placement` („hero” by default). Also used by the
 * family card in „Pierwszy kontakt”.
 *
 * The modal is portalled to <body> and mounted only after the first click, so
 * the server render and hydration never include it.
 */
export function HeroCallback({
  label = "Poproś o telefon",
  placement = "hero",
  className,
}: {
  label?: string;
  /** How the inbox tells these requests apart, e.g. „hero”. */
  placement?: string;
  /** Overrides the trigger's type size and colour. */
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  function show() {
    setMounted(true);
    // One frame in the closed state first, so the opening transition runs.
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  }

  function hide() {
    setOpen(false);
    button.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const focusId = requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("input")?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(focusId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={show}
        className={cn("link-arrow text-body text-on-dark-sage transition-colors hover:text-on-dark", className)}
      >
        <span>{label}</span>
        <span aria-hidden>→</span>
      </button>

      {mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            inert={!open}
            className={cn(
              // Only visibility here: it flips after the 300 ms on close, so
              // the backdrop and the card can fade out first.
              "fixed inset-0 z-[100] flex items-center justify-center p-5",
              "transition-[visibility] duration-300 motion-reduce:transition-none",
              open ? "visible" : "invisible",
            )}
          >
            {/*
              The backdrop: the blur itself is animated (0 → 12 px) together
              with the dimming. Fading a parent's opacity does not fade a
              backdrop blur, which then snapped in after the card.
            */}
            <div
              aria-hidden
              onClick={hide}
              className="absolute inset-0 motion-reduce:transition-none"
              style={{
                backgroundColor: open ? "rgb(35 40 35 / 0.45)" : "rgb(35 40 35 / 0)",
                backdropFilter: open ? "blur(12px)" : "blur(0px)",
                WebkitBackdropFilter: open ? "blur(12px)" : "blur(0px)",
                transition:
                  "background-color 300ms ease-out, backdrop-filter 300ms ease-out, -webkit-backdrop-filter 300ms ease-out",
              }}
            />
            <div
              ref={panel}
              className={cn(
                "relative max-h-[calc(100svh-40px)] w-full max-w-[28rem] overflow-y-auto bg-sage-700 p-card text-on-dark",
                "shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)]",
                "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                open ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.97] opacity-0",
              )}
            >
              <button
                type="button"
                onClick={hide}
                aria-label="Zamknij"
                className="absolute top-3 right-3 flex size-9 items-center justify-center text-[24px] leading-none text-on-dark-lead transition-colors hover:text-bone"
              >
                <span aria-hidden>×</span>
              </button>
              <CallbackForm placement={placement} tone="dark" headingLevel={2} className="w-full" />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
