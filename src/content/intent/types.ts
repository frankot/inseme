import type { KosztContent } from "@/content/home";
import type { ProgramPoint, StageBand } from "@/content/program";

/**
 * The shape every intent page shares (`/leczenie-alkoholizmu`, `/dla-rodziny`,
 * `/detoks-i-kwalifikacja`). Each page answers one search intent.
 *
 * One template, but not one component repeated: every slot has its own form,
 * borrowed from the homepage, so the page reads like the rest of the site
 * rather than a list of lists.
 *
 *   intro      title and lead beside a photograph, the short answer under them
 *   explain    01 · the stage band from /program, pinned heading, numbered list
 *   steps      02 · the homepage's step rows (big clay numerals)
 *   statement  03 · the dark band: one sentence set large, then the detail
 *   cards      04 · a grid of cards
 *   feature    05 · a photograph beside the text, with figures or points
 *   timeline   optional · the step rows again, each with a „when” label:
 *              from the first call to admission
 *   koszt      optional · the homepage's „Koszt i terminy”: prices, NFZ table
 *   proof      optional · review totals and two or three team cards
 *   faq        06 · the homepage FAQ: sticky heading, accordion (DB category)
 *   related    links onward and the phone number
 *
 * The optional slots (Dec 8, 2026) exist only on the pages whose content
 * file has them, so the other pages' panels never show them.
 *
 * These objects are the CMS seed for the pages (plans/CMS_PLAN.md §11.1): the
 * pages are `fixed`, so code owns the slots and their order and an editor
 * changes the copy. Section `id`s are anchors and future CMS section ids, so
 * keep them stable.
 *
 * Writing rules (art. 14 — informing, not advertising): no claims about
 * effectiveness, success rates or treatment time beyond the programme's own
 * length; no "najlepszy", "skuteczny", "gwarantujemy".
 */

export type IntentImage = { src: string; alt: string; caption?: string };
export type IntentLinkTarget = { label: string; href: string };

export type IntentIntro = {
  title: string;
  /** First paragraph set large, the rest as body. */
  lead: string[];
  /**
   * The direct answer, under the lead: what AI overviews and a hurried reader
   * both take from the page. Three or four lines, each one complete.
   */
  summaryTitle: string;
  summary: string[];
  image: IntentImage;
};

export type IntentSteps = {
  id: string;
  label: string;
  title: string;
  lead: string[];
  /** `when`: a small label over the title, e.g. „dziś”, „3 doby”. */
  steps: { title: string; when?: string; body: string }[];
  /** A line after the steps, before the link. */
  note?: string;
  link?: IntentLinkTarget;
};

export type IntentStatement = {
  id: string;
  label: string;
  /** The sentence the band exists for, set at quote size. */
  statement: string;
  body: string[];
  /** Titled points read as columns; untitled ones as a dashed list. */
  points: ProgramPoint[];
  /** Closing line under a rule — a warning, a number to call. */
  closing?: string;
};

export type IntentCards = {
  id: string;
  label: string;
  title: string;
  lead: string;
  /** Number the cards — for a sequence (a procedure), not a set. */
  numbered?: boolean;
  /** `link`: optional, for a card that leads to its own page (Dec 30, 2026). */
  cards: { title: string; body: string; link?: IntentLinkTarget }[];
  note?: string;
  link?: IntentLinkTarget;
};

export type IntentFeature = {
  id: string;
  label: string;
  title: string;
  body: string[];
  image: IntentImage;
  /** Figures in the homepage's stat style ("28 dni" / "minimum…"). */
  facts?: { value: string; label: string }[];
  points?: ProgramPoint[];
  note?: string;
  link?: IntentLinkTarget;
};

/** „Koszt i terminy”, as on the homepage, with its own anchor. */
export type IntentKoszt = Omit<KosztContent, "index"> & { id: string };

/** Who treats, and what others say: review totals and team cards. */
export type IntentProof = {
  id: string;
  label: string;
  title: string;
  lead: string;
  /** Team members shown as cards, in this order. */
  teamIds: string[];
  link?: IntentLinkTarget;
};

export type IntentLink = { title: string; body: string; href: string };

export type IntentPageContent = {
  /** Public route, also the canonical URL. */
  path: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbHome: string;
  breadcrumbLabel: string;
  intro: IntentIntro;
  explain: StageBand;
  steps: IntentSteps;
  statement: IntentStatement;
  cards: IntentCards;
  feature: IntentFeature;
  timeline?: IntentSteps;
  koszt?: IntentKoszt;
  proof?: IntentProof;
  /**
   * Rendered only when the category has published questions. `exclude` lists
   * questions (faq_items ids) this page leaves out of its category; it is set
   * in code only, the CMS does not edit it.
   */
  faq: { label: string; title: string; lead: string; category: string; exclude?: string[] };
  related: { label: string; title: string; linkLabel: string; links: IntentLink[] };
  call: { title: string; body: string; ctaLabel: string };
  /**
   * The page states the stationary programme's price, so it shows the
   * pre-Christmas price note under its short answer (`content/promo.ts`).
   * Set in code only; the CMS does not edit it.
   */
  stayPromo?: boolean;
};
