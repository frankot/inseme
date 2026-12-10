"use client";

import { useEffect, useState, type ReactNode } from "react";

import { STAY_PROMO_ENDS_AT } from "@/content/promo";

/** setTimeout's ceiling; past it the timer would fire at once. */
const MAX_TIMEOUT = 2 ** 31 - 1;

/**
 * Shows `promo` until the promotion ends, then `regular`, without a reload.
 *
 * The cennik offer pages are prerendered once at build and never regenerate,
 * and the others only once a day, so the server's answer can be days old. The
 * first render keeps the server's (`initial`) so hydration matches; the
 * browser's clock then takes over, at once if the end has passed and
 * otherwise exactly when it comes.
 */
export function PromoSwitch({
  initial,
  promo,
  regular,
}: {
  initial: boolean;
  promo: ReactNode;
  regular: ReactNode;
}) {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    if (!active) return;
    const left = STAY_PROMO_ENDS_AT - Date.now();
    if (left <= 0) {
      // One frame later, not synchronously in the effect.
      const frame = requestAnimationFrame(() => setActive(false));
      return () => cancelAnimationFrame(frame);
    }
    if (left > MAX_TIMEOUT) return;
    const timer = setTimeout(() => setActive(false), left);
    return () => clearTimeout(timer);
  }, [active]);

  return <>{active ? promo : regular}</>;
}
