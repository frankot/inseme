"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useSiteContact } from "@/components/site/chrome/site-settings";
import { Cta } from "@/components/site/ui/cta";
import { WhatsAppIcon } from "@/components/site/ui/whatsapp-icon";
import { isStayPromoActive, stayPromo } from "@/content/promo";
import { GA_ID, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Set once the pop-up has been shown: it never comes back in this browser. */
const SEEN_KEY = "insieme-promo-2026-12";
/** Viewing time so far, in ms, carried across pages, reloads and visits. */
const TIME_KEY = "insieme-promo-2026-12-ms";
/** 5 s since Dec 10, 2026 (the user's call; it was 10 s). */
const DELAY_MS = 5_000;
/**
 * The cookie banner goes first, but not forever: someone who never answers it
 * still sees the price after this much viewing time.
 */
const CONSENT_WAIT_MS = 40_000;
const TICK_MS = 500;
/** `consent.tsx`'s storage key: unanswered means its banner is up. */
const CONSENT_KEY = "insieme-consent";

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Pages where it would get in the way: the clock stops there. */
const pausedOn = (path: string) => path === "/polityka-prywatnosci" || /^\/testy\/[^/]+/.test(path);

/** Something else has the visitor's attention right now; try again on the next tick. */
function busy(elapsed: number): boolean {
  if (GA_ID && elapsed < CONSENT_WAIT_MS) {
    const choice = storage()?.getItem(CONSENT_KEY);
    if (choice !== "granted" && choice !== "denied") return true;
  }
  // The callback modal or the photo viewer, or the mobile menu.
  if (document.querySelector('[aria-modal="true"]:not([inert]), [data-panel="menu"]:not([inert])')) return true;
  // Typing into a form.
  const active = document.activeElement;
  return active instanceof HTMLElement && active.matches("input, textarea, select");
}

/**
 * The pre-Christmas price, once, for a visitor new to it (Dec 10, 2026, the
 * user's request): after 5 seconds of viewing, counted across pages — leave
 * the first page after 3 seconds and it opens 2 seconds into the next one.
 * Only time with the tab in view counts. Never on the offer's own page (it
 * counts as seen there), and it waits for the cookie banner, an open dialog
 * or menu, or a form being filled in.
 *
 * From the `tab` breakpoint up it is a centred modal over a dimmed page. On a
 * phone it is a sheet at the bottom with no backdrop, so the page stays
 * readable and scrollable around it: Google demotes mobile pages whose
 * pop-ups cover the content. Closes on ×, Escape or (desktop) the backdrop.
 *
 * Wording and look follow `content/promo.ts`: „Niższa cena”, no amounts or
 * percentage (Dec 18, 2026: the price is on the phone), no urgency. Calls
 * from it count under the placement „promo-popup”.
 */
export function StayPromoPopup() {
  const pathname = usePathname();
  const contact = useSiteContact();
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  /** The centred modal (tab and up) rather than the phone sheet. */
  const [modal, setModal] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const path = useRef(pathname);

  useEffect(() => {
    path.current = pathname;
    // The price is already in view on the offer's page.
    if (pathname === stayPromo.href) storage()?.setItem(SEEN_KEY, "1");
  }, [pathname]);

  useEffect(() => {
    const store = storage();
    if (!store || !isStayPromoActive() || store.getItem(SEEN_KEY)) return;
    let elapsed = Number(store.getItem(TIME_KEY)) || 0;

    // Each tick with the page in view counts as half a second of viewing.
    // Ticks, not clock differences: a throttled or sleeping tab cannot jump
    // the count forward.
    const timer = window.setInterval(() => {
      if (store.getItem(SEEN_KEY) || !isStayPromoActive()) {
        window.clearInterval(timer);
        return;
      }
      if (document.visibilityState !== "visible" || pausedOn(path.current)) return;
      elapsed += TICK_MS;
      store.setItem(TIME_KEY, String(Math.round(elapsed)));
      if (elapsed < DELAY_MS || busy(elapsed)) return;

      window.clearInterval(timer);
      store.setItem(SEEN_KEY, "1");
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setModal(window.matchMedia("(min-width: 768px)").matches);
      setMounted(true);
      // Painted closed first, so the opening transition runs. A timeout, not
      // requestAnimationFrame: rAF waits for a frame, which a background or
      // headless page may never draw.
      window.setTimeout(() => setOpen(true), 50);
      track("promo_view");
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const focusId = requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    // Only the desktop modal locks the page; the phone sheet leaves it scrollable.
    if (modal) document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(focusId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [open, modal]);

  if (!mounted) return null;

  const close = () => setOpen(false);

  return createPortal(
    <div
      role="dialog"
      aria-modal={modal}
      aria-labelledby={titleId}
      inert={!open}
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-[95] tab:inset-0 tab:flex tab:items-center tab:justify-center tab:p-5",
        // Visibility flips after the 300 ms on close, so the panel can fade out first.
        "transition-[visibility] duration-300 motion-reduce:transition-none",
        open ? "visible" : "invisible",
      )}
    >
      <div
        aria-hidden
        onClick={close}
        className={cn(
          "pointer-events-auto absolute inset-0 hidden bg-[rgb(35_40_35/0.45)] tab:block",
          "transition-opacity duration-300 ease-out motion-reduce:transition-none",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={panel}
        tabIndex={-1}
        data-track="promo-popup"
        className={cn(
          "pointer-events-auto relative w-full bg-cream text-ink-900 outline-none",
          "border-t border-line-strong px-gutter pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]",
          "shadow-[0_-18px_48px_-24px_rgba(0,0,0,0.35)]",
          "tab:max-w-[30rem] tab:border-t-0 tab:p-card tab:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6)]",
          "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
          open
            ? "translate-y-0 opacity-100 tab:scale-100"
            : "translate-y-full opacity-100 tab:translate-y-4 tab:scale-[0.97] tab:opacity-0",
        )}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Zamknij"
          className="absolute top-2 right-2 flex size-10 items-center justify-center text-[26px] leading-none text-ink-400 transition-colors hover:text-ink-900"
        >
          <span aria-hidden>×</span>
        </button>

        <p className="text-eyebrow uppercase tracking-[0.2em] text-sage-700">{stayPromo.popupEyebrow}</p>
        <h2 id={titleId} className="mt-2 pr-8 font-heading text-heading text-ink-900">
          Program stacjonarny: 4 tygodnie w ośrodku
        </h2>
        <p className="mt-3 font-heading text-[clamp(30px,3.4vw,40px)] leading-[1.05] tracking-[-0.03em] text-ink-900">
          {stayPromo.headline}
        </p>
        <p className="mt-2 text-pretty text-meta text-sage-700">{stayPromo.condition}</p>
        <p className="mt-3 text-pretty text-meta text-ink-500">
          {stayPromo.details}
          <span className="hidden tab:inline">
            {" "}
            Program obejmuje ok. 160 godzin terapii, nocleg, wyżywienie i całodobową opiekę.
          </span>
        </p>

        <div className="mt-5 flex items-stretch gap-2.5">
          <Cta
            href={`tel:${contact.phoneHref}`}
            variant="solid"
            className="grow justify-between gap-4 tabular-nums"
          >
            Zadzwoń: {contact.phone}
          </Cta>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Napisz na WhatsAppie"
            title="Napisz na WhatsAppie"
            // Square, the call button's height: its 2 × 15px padding plus one line.
            className="flex size-[calc(var(--text-body)*var(--text-body--line-height)+30px)] shrink-0 items-center justify-center border border-line-strong text-ink-900 transition-colors hover:border-[#25D366] hover:text-[#25D366]"
          >
            <WhatsAppIcon className="size-[26px]" />
          </a>
        </div>
        <Link
          href={stayPromo.href}
          onClick={close}
          className="link-arrow mt-4 text-meta text-sage-600 transition-colors hover:text-sage-700"
        >
          <span>Szczegóły programu</span>
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>,
    document.body,
  );
}
