"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import { useSiteContact } from "@/components/site/chrome/site-settings";
import { SiteImage } from "@/components/site/ui/site-image";
import { WhatsAppIcon } from "@/components/site/ui/whatsapp-icon";
import type { SiteContact } from "@/content/home";
import {
  barLinks,
  isNavGroup,
  isPathActive,
  panelLinks,
  type NavEntry,
} from "@/content/nav";
import { cn } from "@/lib/utils";

const LOGO = "/brand/logo-insieme.svg";

/**
 * How far down the page the compact bar slides in, as a fraction of the
 * viewport. Below it the bar is gone — the hero carries its own transparent
 * header — and above it the bar simply stays. One threshold, no direction
 * tracking: the bar never moves while you are reading.
 */
const SHOW_AFTER = 0.7;

type Tone = "dark" | "light";

/**
 * `hero`  — the homepage: a transparent bar on the photograph plus the fixed
 *           compact bar that the threshold above reveals and hides.
 * `solid` — every subpage: there is no photograph to sit on and nothing to
 *           scroll past, so the compact bar is simply sticky and always there.
 */
export type HeaderVariant = "hero" | "solid";

export function SiteHeader({
  nav = barLinks,
  mobileNav = panelLinks,
  contact: contactProp,
  variant = "hero",
}: {
  nav?: NavEntry[];
  mobileNav?: NavEntry[];
  contact?: SiteContact;
  variant?: HeaderVariant;
}) {
  const siteContact = useSiteContact();
  const contact = contactProp ?? siteContact;
  const solid = variant === "solid";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (solid) return;
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * SHOW_AFTER);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [solid]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = useCallback(() => setMenuOpen(false), []);
  // Opening the menu always brings the solid compact bar in, even at the top of
  // the page: the panel needs a real bar above it, not the transparent hero one.
  const barShown = solid || scrolled || menuOpen;
  const toggle = useCallback(() => setMenuOpen((open) => !open), []);

  return (
    <>
      {/* Compact bar: full-width, flush to the top, slid in past the threshold. */}
      <header
        data-track="header"
        inert={!barShown}
        className={cn(
          // The same plain cream as section 01, and nothing else: no rule, no
          // shape, no glass. The bar is a surface the page runs under, and the
          // dropdown that hangs off it is cut from the same sheet.
          "inset-x-0 top-0 z-70 bg-cream",
          // Subpages have no hero to overlap, so the bar takes up its own space
          // and stays put; on the homepage it floats over the photograph.
          solid ? "sticky" : "fixed",
          // Pure slide, no cross-fade: the bar travels, it does not dissolve.
          // Entry decelerates into place, exit accelerates away.
          !solid &&
            "will-change-transform transition-transform motion-reduce:transition-none",
          !solid &&
            (barShown
              ? "translate-y-0 duration-[520ms] ease-[cubic-bezier(.16,1,.3,1)]"
              : "-translate-y-full duration-[340ms] ease-[cubic-bezier(.7,0,.84,0)]"),
        )}
      >
        <Bar
          tone="light"
          height="h-nav-sticky"
          nav={nav}
          contact={contact}
          onBurger={toggle}
          menuOpen={menuOpen}
          logoWidth="w-[clamp(90px,7vw,106px)]"
          compact
        />
      </header>

      {/*
        Mobile panel: rises from the bottom and stops below the bar, so the
        navbar — and its burger, now the close control — stays visible.
      */}
      <div
        data-track="header"
        // Lets the pre-Christmas pop-up wait while the menu is open.
        data-panel="menu"
        inert={!menuOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 z-60 flex flex-col bg-cream",
          barShown ? "top-nav-sticky" : "top-nav",
          "will-change-transform transition-transform motion-reduce:transition-none",
          menuOpen
            ? "translate-y-0 duration-[520ms] ease-[cubic-bezier(.16,1,.3,1)]"
            : "translate-y-full duration-[340ms] ease-[cubic-bezier(.7,0,.84,0)]",
        )}
      >
        <MobileMenu nav={mobileNav} contact={contact} onNavigate={close} />
      </div>

      {/* Transparent bar on the hero photo; yields to the compact bar when the
          menu opens so only one header is ever on screen. */}
      {!solid && (
        <header
          data-track="header"
          inert={menuOpen}
          className={cn(
            "absolute inset-x-0 top-0 z-60 transition-opacity duration-300",
            menuOpen && "pointer-events-none opacity-0",
          )}
        >
          <Bar
            tone="dark"
            height="h-nav"
            nav={nav}
            contact={contact}
            onBurger={toggle}
            menuOpen={menuOpen}
            logoWidth="w-[clamp(100px,8.4vw,122px)]"
            tagline
            phoneMenu={false}
          />
        </header>
      )}
    </>
  );
}

/**
 * A nav destination. Anchors and `tel:` stay plain <a> — Link has nothing to
 * prefetch and would swallow the fragment scroll; real routes get client-side
 * navigation and prefetching.
 */
function NavAnchor({
  href,
  children,
  className,
  onClick,
  active = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}) {
  const state = active ? "true" : undefined;
  if (href.startsWith("/") && !href.startsWith("/#")) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={className}
        data-active={state}
      >
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={onClick} className={className} data-active={state}>
      {children}
    </a>
  );
}

/**
 * The mobile panel, in the desktop bar's terms rather than as a poster: the
 * same heading face at one modest size, links as plain rows on hairlines, and
 * a group as its label with the bar's chevron — tapping it opens its links
 * underneath, as hovering opens the dropdown above. The group holding the
 * current page starts open, and the current page carries the bar's underline.
 */
function MobileMenu({
  nav,
  contact,
  onNavigate,
}: {
  nav: NavEntry[];
  contact: SiteContact;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const [openGroup, setOpenGroup] = useState<string | null>(
    () =>
      nav.find(
        (entry) => isNavGroup(entry) && entry.items.some((item) => isPathActive(pathname, item.href)),
      )?.label ?? null,
  );
  const row = "nav-link font-heading text-[19px] leading-none tracking-[-0.01em] text-ink-900";

  return (
    <nav
      aria-label="Menu"
      className="mx-auto flex w-full max-w-[1440px] flex-auto flex-col overflow-y-auto px-gutter pt-2 pb-[clamp(28px,6vw,48px)]"
    >
      <ul className="flex flex-col">
        {nav.map((entry) =>
          isNavGroup(entry) ? (
            <li key={entry.label} className="border-b border-line">
              <button
                type="button"
                aria-expanded={openGroup === entry.label}
                onClick={() => setOpenGroup((open) => (open === entry.label ? null : entry.label))}
                className="flex w-full items-center justify-between py-3.5 text-left"
              >
                <span
                  className={row}
                  data-active={entry.items.some((item) => isPathActive(pathname, item.href)) ? "true" : undefined}
                >
                  {entry.label}
                </span>
                <Chevron open={openGroup === entry.label} />
              </button>
              {openGroup === entry.label ? (
                <ul className="flex flex-col items-start gap-3.5 pb-5">
                  {entry.items.map((item) => (
                    <li key={item.href + item.label}>
                      <NavAnchor
                        href={item.href}
                        onClick={onNavigate}
                        active={isPathActive(pathname, item.href)}
                        className="nav-link font-heading text-[16px] text-ink-600"
                      >
                        {item.label}
                      </NavAnchor>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ) : (
            <li key={entry.href + entry.label} className="border-b border-line">
              {/* The whole row is the tap target; the underline stays under the words. */}
              <NavAnchor href={entry.href} onClick={onNavigate} className="flex py-3.5">
                <span
                  className={row}
                  data-active={isPathActive(pathname, entry.href) ? "true" : undefined}
                >
                  {entry.label}
                </span>
              </NavAnchor>
            </li>
          ),
        )}
      </ul>

      <a
        href={`tel:${contact.phoneHref}`}
        onClick={onNavigate}
        className="mt-7 inline-flex items-center justify-between gap-4 bg-ink-900 px-5 py-[15px] font-heading text-[18px] leading-none tracking-[-0.01em] tabular-nums text-bone transition-colors hover:bg-ink-700"
      >
        <span>Zadzwoń: {contact.phone}</span>
        <span aria-hidden className="text-[16px]">
          →
        </span>
      </a>
      <span className="mt-3 text-[13px] leading-[1.7] text-ink-400">
        {contact.addressLine1}, {contact.addressLine2}
      </span>
    </nav>
  );
}

function DesktopNavEntry({
  entry,
  dark,
  compact,
}: {
  entry: NavEntry;
  dark: boolean;
  compact: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClassName = cn(
    "nav-link whitespace-nowrap font-heading transition-colors",
    compact ? "text-[clamp(15px,1.05vw,17px)]" : "text-[clamp(14px,1.05vw,17px)]",
    dark
      ? "text-on-dark-2 text-shadow-nav hover:text-white"
      : "text-ink-900",
  );

  if (!isNavGroup(entry)) {
    return (
      <NavAnchor
        href={entry.href}
        className={linkClassName}
        active={isPathActive(pathname, entry.href)}
      >
        {entry.barLabel ?? entry.label}
      </NavAnchor>
    );
  }

  // The parent stays underlined while its panel is open, and whenever the
  // current page lives inside it (e.g. /osrodek under "O nas").
  const groupActive = entry.items.some((item) =>
    isPathActive(pathname, item.href),
  );

  return (
    <div
      // Full bar height, not just the button's: it is what makes `top-full`
      // land on the bar's bottom edge, so the panel meets it with no seam —
      // and it means the cursor never crosses dead ground on the way down.
      className="relative flex items-center self-stretch"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (!next || !e.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        data-active={open || groupActive ? "true" : undefined}
        className={cn(linkClassName, "flex cursor-pointer items-center gap-[5px]")}
      >
        {entry.label}
        <Chevron open={open} />
      </button>
      <div
        className={cn(
          "absolute left-0 top-full z-10 transition-opacity duration-200",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        {/*
          Nothing of its own: no rule, no shadow, the same cream as the bar. The
          panel is not a surface over the header — it is the header, carried on
          past its edge for as long as the group is open, down to the rows
          behaving like the links above them.

          `items-start` is what makes that true: it shrinks each row to its own
          label, so `nav-link`'s rule wipes across the words rather than across
          the width of the panel. The inset that used to sit on each row moved
          out here for the same reason.
        */}
        <div className="flex min-w-[148px] flex-col items-start gap-2 bg-cream px-4 py-3">
          {entry.items.map((item) => (
            <NavAnchor
              key={item.href + item.label}
              href={item.href}
              active={isPathActive(pathname, item.href)}
              className="nav-link font-heading text-[15px] text-ink-900"
            >
              {item.label}
            </NavAnchor>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * The mark on a nav group: down at rest, flipped when its panel is open. Drawn
 * rather than typed, so it keeps its weight against the heading face at every
 * step of the fluid nav size.
 */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 10 6"
      className={cn(
        "w-[9px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none",
        open && "rotate-180",
      )}
    >
      <path
        d="M1 1.4 5 4.6 9 1.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Bar({
  tone,
  height,
  nav,
  contact,
  onBurger,
  menuOpen,
  logoWidth,
  tagline = false,
  compact = false,
  phoneMenu = true,
}: {
  tone: Tone;
  height: string;
  nav: NavEntry[];
  contact: SiteContact;
  onBurger: () => void;
  menuOpen: boolean;
  logoWidth: string;
  /** The wordmark's "ośrodek terapii uzależnień" line — hero bar only. */
  tagline?: boolean;
  /** Tighter type and spacing, for the short bar that slides in on scroll. */
  compact?: boolean;
  /**
   * The menu button on phones. Off for the homepage's hero bar: on a phone the
   * hero shows the logo alone, and the menu lives on the bar that slides in.
   */
  phoneMenu?: boolean;
}) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        // Three tracks so the logo sits dead-center regardless of how much
        // the phone CTA or the nav links weigh on either side. The gap is
        // tighter than the gutter: the side tracks need every pixel the links
        // can get before `bar` hands them back to the burger.
        "mx-auto grid w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-[clamp(16px,3vw,48px)] px-gutter",
        height,
      )}
    >
      {/* Tablet: the links are in the burger, so the phone takes their track. */}
      <div className="hidden items-center gap-2 justify-self-start tab:flex bar:hidden">
        <PhoneLink contact={contact} dark={dark} compact={compact} />
        {compact && <WhatsAppLink href={contact.whatsappHref} />}
      </div>

      <nav
        className={cn(
          // `self-stretch` so a group's hover area — and the panel hanging off
          // it — can reach the bar's bottom edge; the row itself stays centred.
          "hidden items-center bar:flex bar:self-stretch",
          compact
            ? "gap-[clamp(14px,1.6vw,28px)]"
            : "gap-[clamp(14px,1.5vw,26px)]",
        )}
      >
        {nav.map((entry) => (
          <DesktopNavEntry
            key={entry.label}
            entry={entry}
            dark={dark}
            compact={compact}
          />
        ))}
      </nav>

      <Link
        href="/"
        className={cn(
          "col-start-2 flex shrink-0 justify-self-center",
          tagline ? "flex-col items-center gap-[5px]" : "items-center",
        )}
      >
        <Logo className={logoWidth} invert={dark} />
        {tagline && (
          <span
            className={cn(
              "text-[9.5px] uppercase tracking-[0.26em]",
              dark ? "text-on-dark-2/70" : "text-ink-200",
            )}
          >
            ośrodek terapii uzależnień
          </span>
        )}
      </Link>

      <div className="col-start-3 flex items-center justify-self-end gap-gutter">
        <div className="hidden items-center gap-2 bar:flex">
          <PhoneLink contact={contact} dark={dark} compact={compact} />
          {compact && <WhatsAppLink href={contact.whatsappHref} />}
        </div>

        <button
          type="button"
          onClick={onBurger}
          aria-expanded={menuOpen}
          className={cn(
            "items-center gap-[11px] px-0.5 py-[11px] text-eyebrow uppercase bar:hidden",
            phoneMenu ? "flex" : "hidden tab:flex",
            dark ? "text-on-dark-2 text-shadow-nav" : "text-ink-900",
          )}
        >
          <span>Menu</span>
          <span className="burger-icon" data-open={menuOpen} aria-hidden>
            <span />
            <span />
          </span>
        </button>
      </div>
    </div>
  );
}

function PhoneLink({
  contact,
  dark,
  compact,
}: {
  contact: SiteContact;
  dark: boolean;
  compact: boolean;
}) {
  return (
    <a
      href={`tel:${contact.phoneHref}`}
      className={cn(
        "group inline-flex items-center whitespace-nowrap border font-heading leading-none tabular-nums transition-colors",
        compact
          ? "gap-2 px-[14px] py-[7px] text-[clamp(13px,0.95vw,15px)]"
          : "gap-[9px] px-[21px] py-[11px] text-nav",
        dark
          ? "border-bone/40 bg-bone/6 text-bone text-shadow-nav hover:border-bone hover:bg-bone hover:text-ink-900"
          : "border-ink-900/25 bg-ink-900/5 text-ink-900 hover:border-ink-900 hover:bg-ink-900 hover:text-bone",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "block size-[5px] rounded-full",
          dark ? "bg-sage-300" : "bg-sage-300 group-hover:bg-sage-600",
        )}
      />
      <span>{contact.phone}</span>
    </a>
  );
}

/**
 * WhatsApp beside the number on the compact bar (Dec 8, 2026): the plain
 * glyph, no box, turning WhatsApp green on hover. The padding only widens
 * the tap target. The hero bar leaves it out: the hero has its own button.
 */
function WhatsAppLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Napisz na WhatsAppie"
      title="Napisz na WhatsAppie"
      className="flex shrink-0 items-center justify-center p-1.5 text-ink-900 transition-colors hover:text-[#25D366]"
    >
      <WhatsAppIcon className="size-[20px]" />
    </a>
  );
}

function Logo({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <SiteImage
      src={LOGO}
      alt="Insieme"
      width={930}
      height={253}
      // Eager, not preloaded: a head preload would compete with the hero
      // photo (the LCP) for the first connections, and the SVG is tiny.
      loading="eager"
      className={cn(
        "h-auto",
        className,
        invert && "brightness-0 invert opacity-95",
      )}
    />
  );
}
