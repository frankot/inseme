"use client";

import { useSiteContact } from "@/components/site/chrome/site-settings";
import { Cta, type CtaVariant } from "@/components/site/ui/cta";
import { cn } from "@/lib/utils";

/**
 * The phone number and a call button, from the settings, for server-rendered
 * places that have no contact of their own: where a price used to be
 * (Dec 18, 2026, the owner: the stay and the weekend therapy are priced on
 * the phone) and the pre-Christmas note. Calls count under the nearest
 * `data-track` area, like every other phone link.
 */
export function PhoneNumber() {
  return <>{useSiteContact().phone}</>;
}

export function CallCta({
  label = "Zadzwoń",
  withNumber = true,
  variant = "solid",
  className,
}: {
  label?: string;
  /** „Zadzwoń: 669 916 005”, or the label alone where the number is beside it already. */
  withNumber?: boolean;
  variant?: CtaVariant;
  className?: string;
}) {
  const contact = useSiteContact();
  return (
    <Cta href={`tel:${contact.phoneHref}`} variant={variant} className={cn("tabular-nums", className)}>
      {withNumber ? `${label}: ${contact.phone}` : label}
    </Cta>
  );
}
