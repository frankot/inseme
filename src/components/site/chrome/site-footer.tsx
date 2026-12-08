import { ConsentSettingsButton } from "@/components/site/chrome/consent";
import { Container } from "@/components/site/ui/container";
import { SiteImage } from "@/components/site/ui/site-image";
import { WhatsAppIcon } from "@/components/site/ui/whatsapp-icon";
import {
  footerDefaults,
  type FooterContent,
  type SiteContact,
} from "@/content/home";
import type { SocialLinks } from "@/content/settings";
import { getSiteSettings } from "@/lib/queries/settings";

/** Shown only for the profiles filled in under Ustawienia. */
const SOCIAL_LABELS = [
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["youtube", "YouTube"],
  ["linkedin", "LinkedIn"],
] as const satisfies readonly (readonly [keyof SocialLinks, string])[];

export async function SiteFooter({
  content = footerDefaults,
  contact: contactProp,
}: {
  content?: FooterContent;
  contact?: SiteContact;
}) {
  const settings = await getSiteSettings();
  const contact = contactProp ?? settings.contact;
  const social = SOCIAL_LABELS.filter(([key]) => settings.socialLinks[key]);
  return (
    /*
     * The stack closes on a dark sheet, pulled up over the last band with a
     * curved top — the mirror of how a raised band is laid over the one below
     * it. The foot stays square: it is the page's bottom edge, with nothing
     * behind it for a curve to be cut against.
     *
     * `z-20` because a raised band is itself `z-10` — without it a page that
     * ends on a raised sheet (Przyjazd on /osrodek) paints over the curve.
     */
    <footer data-track="footer" className="relative z-20 -mt-slab rounded-t-slab bg-ink-950">
      <Container className="grid gap-9 gap-x-[clamp(24px,3vw,64px)] pt-[clamp(40px,4.5vw,64px)] pb-[clamp(32px,3.5vw,48px)] sm:grid-cols-2 desk:grid-cols-4">
        <div>
          <SiteImage
            src="/brand/logo-insieme.svg"
            alt="Insieme"
            width={930}
            height={253}
            // The mark is drawn for light grounds; on this one it is knocked
            // back to white, the same treatment the header gives it over the
            // hero photograph.
            className="h-8 w-26 object-contain object-left brightness-0 opacity-95 invert"
          />
          <span className="mt-2 block text-[9.5px] uppercase tracking-[0.26em] text-on-dark-muted">
            {content.tagline}
          </span>
          <span className="mt-[18px] block text-[13.5px] leading-[1.7] text-on-dark-muted">
            {contact.addressLine1}
            <br />
            {contact.addressLine2}
          </span>
        </div>

        <FooterColumn title={content.columnTitle}>
          {content.links.slice(0, 6).map((link) => (
            <FooterLink key={link.label} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={content.helpColumnTitle}>
          {content.helpLinks.map((link) => (
            <FooterLink key={link.label} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title={content.contactTitle}>
          <FooterLink href={`tel:${contact.phoneHref}`}>
            {contact.phone}
          </FooterLink>
          <FooterLink href={contact.whatsappHref} external>
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="size-[14px] shrink-0" />
              WhatsApp
            </span>
          </FooterLink>
          <FooterLink href={`mailto:${contact.email}`}>
            {contact.email}
          </FooterLink>
          {social.length > 0 && (
            <span className="flex flex-wrap gap-x-4">
              {social.map(([key, label]) => (
                <FooterLink key={key} href={settings.socialLinks[key]!}>
                  {label}
                </FooterLink>
              ))}
            </span>
          )}
          <FooterLink href={content.privacyHref}>
            {content.privacyLabel}
          </FooterLink>
          <ConsentSettingsButton className="self-start text-left text-[13.5px] leading-[1.7] text-on-dark-lead transition-colors hover:text-sage-300" />

          {/* The emergency numbers close the contact column rather than
              taking one of their own — the fourth column went to the
              intent pages. Still set apart: a rule, its own label, 112 large. */}
          <div className="mt-3 flex flex-col gap-2 border-t border-white/12 pt-4">
            <span className="text-eyebrow uppercase tracking-[0.2em] text-clay-300">
              {content.emergencyLabel}
            </span>
            <span className="font-heading text-[26px] leading-none tracking-[-0.03em] tabular-nums text-on-dark">
              {content.emergencyNumber}
            </span>
            <span className="text-[13.5px] leading-[1.7] text-on-dark-muted">
              {content.helplineLabel}
              <br />
              <span className="tabular-nums text-on-dark-sage-2">
                {content.helplineNumber}
              </span>
            </span>
          </div>
        </FooterColumn>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {/*
        The warm label tier survives the swap to a dark ground: clay-600 reads
        as the eyebrow colour on cream, clay-300 does the same job here. Going
        neutral would have cost the footer the one hue that marks a label.
      */}
      <span className="mb-1 text-eyebrow uppercase tracking-[0.2em] text-clay-300">
        {title}
      </span>
      {children}
    </div>
  );
}

function FooterLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  /** Opens in a new tab, e.g. a WhatsApp chat. */
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="text-[13.5px] leading-[1.7] text-on-dark-lead transition-colors hover:text-sage-300"
    >
      {children}
    </a>
  );
}
