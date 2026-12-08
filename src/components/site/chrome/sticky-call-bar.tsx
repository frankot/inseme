"use client";

import { useEffect, useState } from "react";

import { useSiteContact } from "@/components/site/chrome/site-settings";
import { WhatsAppIcon } from "@/components/site/ui/whatsapp-icon";
import type { SiteContact } from "@/content/home";
import { cn } from "@/lib/utils";

/** Hidden from `tab` up, where the header bar carries the number. */
const BAR_H = 48;
/** The bar plus the iPhone home-indicator strip, so the number is never under it. */
const BAR_HEIGHT = `calc(${BAR_H}px + env(safe-area-inset-bottom))`;

/**
 * The phone, permanently within thumb reach on a phone.
 *
 * Most of this site's traffic is mobile and the call is the conversion — a
 * number that scrolls away is a number that does not get dialled. It appears
 * only once the hero's own button has scrolled off, so the two never compete,
 * and it hides from the `tab` breakpoint up, where the header bar already carries
 * the number.
 *
 * The mobile menu panel sits at z-60 and covers the viewport to the bar's top,
 * so an open menu hides this without the two needing to know about each other.
 */
export function StickyCallBar({
  contact: contactProp,
}: {
  contact?: SiteContact;
}) {
  const siteContact = useSiteContact();
  const contact = contactProp ?? siteContact;
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Roughly one screen: past the hero, where the primary button used to be.
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Keeps the footer's last line clear of the bar. */}
      <div aria-hidden style={{ height: BAR_HEIGHT }} className="tab:hidden" />

      <div
        data-track="sticky"
        inert={!shown}
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 bg-ink-900 tab:hidden",
          "will-change-transform transition-transform motion-reduce:transition-none",
          shown
            ? "translate-y-0 duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)]"
            : "translate-y-full duration-[280ms] ease-[cubic-bezier(.7,0,.84,0)]",
        )}
        style={{ height: BAR_HEIGHT, paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {/*
          The number takes the strip and stays one big tap target; WhatsApp is a
          square at its right end behind a hairline (Dec 8, 2026).
        */}
        <div className="flex h-full">
          <a
            href={`tel:${contact.phoneHref}`}
            aria-label={`Zadzwoń: ${contact.phone}`}
            className="flex h-full min-w-0 flex-1 items-center justify-center font-heading text-[21px] font-medium tracking-[0.03em] tabular-nums text-bone transition-colors active:bg-ink-700"
          >
            {contact.phone}
          </a>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Napisz na WhatsAppie"
            className="flex h-full shrink-0 items-center justify-center border-l border-bone/15 text-bone transition-colors active:bg-ink-700"
            style={{ width: BAR_H }}
          >
            <WhatsAppIcon className="size-[22px]" />
          </a>
        </div>
      </div>
    </>
  );
}
