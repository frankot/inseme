import { definePage, defineSection } from "@/cms/define";
import { f, paragraphs, points } from "@/cms/fields";
import { FAQ_CATEGORIES } from "@/lib/faq-categories";
import { detoksIKwalifikacjaDefaults } from "@/content/intent/detoks-i-kwalifikacja";
import { dlaRodzinyDefaults } from "@/content/intent/dla-rodziny";
import { leczenieAlkoholizmuDefaults } from "@/content/intent/leczenie-alkoholizmu";
import { leczenieHazarduDefaults } from "@/content/intent/leczenie-hazardu";
import { leczenieLekomaniiDefaults } from "@/content/intent/leczenie-lekomanii";
import { leczenieNarkomaniiDefaults } from "@/content/intent/leczenie-narkomanii";
import type { IntentPageContent } from "@/content/intent/types";
import { terapiaUzaleznienWarszawaDefaults } from "@/content/intent/terapia-uzaleznien-warszawa";

import { kosztFields, stageBandData, stageBandFields } from "./shared";

/**
 * The SEO intent pages (plans/CMS_PLAN.md §11.1). One definition, one page per
 * search intent: the same eight sections, each page seeded from its own content file.
 * Section `id`s inside the content (the anchors) stay in code.
 *
 * Three optional sections (Dec 8, 2026) sit between „Zdjęcie z tekstem” and
 * „Pytania”: the call-to-admission timeline, „Koszt i terminy” and „Zespół i
 * opinie”. A page has them only when its content file defines them, so the
 * other pages' panels and numbering are unchanged.
 */

const titled = (label: string, max: number) =>
  f.group(label, { title: f.text("Tytuł", { max: 90 }), body: f.textarea("Treść", { max }) });

const coreSections = [
  defineSection({
    id: "intro",
    label: "Otwarcie",
    canDisable: false,
    fields: f.group("Otwarcie", {
      breadcrumbLabel: f.text("Okruszek", { max: 40 }),
      title: f.textarea("Tytuł (H1)", { max: 90 }),
      lead: paragraphs("Wstęp", 1, 3, "Pierwszy akapit jest większy."),
      summaryTitle: f.text("Nagłówek skrótu", { max: 30 }),
      summary: f.list("W skrócie", f.textarea("Zdanie", { max: 220 }), {
        min: 3,
        max: 4,
        hint: "Bezpośrednia odpowiedź na pytanie strony — to cytują wyszukiwarki i asystenci AI.",
      }),
      image: f.image("Zdjęcie", { caption: true }),
    }),
  }),
  defineSection({
    id: "explain",
    label: "Pas z listą",
    numbered: true,
    fields: f.group("Pas z listą", stageBandFields),
  }),
  defineSection({
    id: "steps",
    label: "Kroki",
    numbered: true,
    fields: f.group("Kroki", {
      label: f.text("Nadtytuł", { max: 40 }),
      title: f.text("Tytuł", { max: 90 }),
      lead: paragraphs("Wstęp", 1, 2),
      steps: f.list("Kroki", titled("Krok", 400), { min: 2, max: 6, titleKey: "title" }),
      note: f.textarea("Notka", { max: 300, optional: true }),
      link: f.link("Link", { optional: true }),
    }),
  }),
  defineSection({
    id: "statement",
    label: "Ciemny pas",
    numbered: true,
    fields: f.group("Ciemny pas", {
      label: f.text("Nadtytuł", { max: 40 }),
      statement: f.textarea("Zdanie główne", { max: 140, hint: "Duży cytat otwierający pas." }),
      body: paragraphs("Akapity", 1, 2),
      points: points("Punkty", 0, 3, "optional"),
      closing: f.textarea("Zakończenie", { max: 400, optional: true }),
    }),
  }),
  defineSection({
    id: "cards",
    label: "Karty",
    numbered: true,
    fields: f.group("Karty", {
      label: f.text("Nadtytuł", { max: 40 }),
      title: f.text("Tytuł", { max: 90 }),
      lead: f.textarea("Wstęp", { max: 500 }),
      numbered: f.toggle("Numeruj karty", { hint: "Dla kolejnych etapów, nie dla zbioru." }),
      cards: f.list(
        "Karty",
        f.group("Karta", {
          title: f.text("Tytuł", { max: 90 }),
          body: f.textarea("Treść", { max: 300 }),
          link: f.link("Link", { optional: true, hint: "Opcjonalnie: strona, do której prowadzi karta." }),
        }),
        { min: 2, max: 6, titleKey: "title" },
      ),
      note: f.textarea("Notka", { max: 400, optional: true }),
      link: f.link("Link", { optional: true }),
    }),
  }),
  defineSection({
    id: "feature",
    label: "Zdjęcie z tekstem",
    numbered: true,
    fields: f.group("Zdjęcie z tekstem", {
      label: f.text("Nadtytuł", { max: 40 }),
      title: f.text("Tytuł", { max: 90 }),
      body: paragraphs("Akapity", 1, 2),
      image: f.image("Zdjęcie"),
      facts: f.list(
        "Liczby",
        f.group("Liczba", {
          value: f.text("Wartość", { max: 14 }),
          label: f.text("Podpis", { max: 40 }),
        }),
        { max: 4, titleKey: "value", hint: "Liczby albo punkty — zwykle jedno z dwojga." },
      ),
      points: points("Punkty", 0, 4, "optional"),
      note: f.textarea("Notka", { max: 400, optional: true }),
      link: f.link("Link", { optional: true }),
    }),
  }),
];

const timelineSection = defineSection({
  id: "timeline",
  label: "Od telefonu do przyjęcia",
  numbered: true,
  fields: f.group("Od telefonu do przyjęcia", {
    label: f.text("Nadtytuł", { max: 40 }),
    title: f.text("Tytuł", { max: 90 }),
    lead: paragraphs("Wstęp", 1, 2),
    steps: f.list(
      "Kroki",
      f.group("Krok", {
        title: f.text("Tytuł", { max: 90 }),
        when: f.text("Kiedy", { max: 60, optional: true, hint: "Mały napis nad tytułem, np. „dziś” albo „3 doby”." }),
        body: f.textarea("Treść", { max: 400 }),
      }),
      { min: 2, max: 6, titleKey: "title" },
    ),
    note: f.textarea("Notka", { max: 300, optional: true }),
    link: f.link("Link", { optional: true }),
  }),
});

const kosztSection = defineSection({
  id: "koszt",
  label: "Koszt i terminy",
  numbered: true,
  fields: kosztFields,
});

const proofSection = defineSection({
  id: "proof",
  label: "Zespół i opinie",
  numbered: true,
  fields: f.group("Zespół i opinie", {
    label: f.text("Nadtytuł", { max: 40 }),
    title: f.text("Tytuł", { max: 90 }),
    lead: f.textarea("Wstęp", { max: 400 }),
    teamIds: f.ref("Osoby", "team", {
      multiple: true,
      max: 3,
      hint: "Karty z /zespol, w tej kolejności. Oceny z Google i osrodkiterapii.pl dochodzą same.",
    }),
    link: f.link("Link", { optional: true }),
  }),
});

const closingSections = [
  defineSection({
    id: "faq",
    label: "Pytania",
    numbered: true,
    fields: f.group("Pytania", {
      label: f.text("Nadtytuł", { max: 40 }),
      title: f.text("Tytuł", { max: 90 }),
      lead: f.textarea("Wstęp", { max: 300 }),
      category: f.select(
        "Kategoria pytań",
        // The topic groups; "Ogólne" questions belong on /faq, not on a topic page.
        FAQ_CATEGORIES.filter((category) => category.value !== "ogolne").map(({ value, label }) => ({
          value,
          label,
        })),
        { hint: "Pytania z tą kategorią w FAQ. Sekcja znika, gdy nie ma żadnego." },
      ),
    }),
  }),
  defineSection({
    id: "related",
    label: "Powiązane i telefon",
    fields: f.group("Powiązane i telefon", {
      label: f.text("Nadtytuł", { max: 40 }),
      title: f.text("Tytuł", { max: 90 }),
      linkLabel: f.text("Napis na kartach", { max: 20 }),
      links: f.list(
        "Linki",
        f.group("Link", {
          title: f.text("Tytuł", { max: 60 }),
          body: f.textarea("Opis", { max: 200 }),
          href: f.text("Adres", { max: 200, hint: "Ścieżka na stronie, np. /dla-rodziny" }),
        }),
        { min: 1, max: 4, titleKey: "title" },
      ),
      call: f.group("Telefon", {
        title: f.text("Tytuł", { max: 90 }),
        body: f.textarea("Treść", { max: 300 }),
        ctaLabel: f.text("Przycisk", { max: 30 }),
      }),
    }),
  }),
];

/** The eight shared sections, plus the optional ones this page's content defines. */
function sectionsFor(copy: IntentPageContent) {
  return [
    ...coreSections,
    ...(copy.timeline ? [timelineSection] : []),
    ...(copy.koszt ? [kosztSection] : []),
    ...(copy.proof ? [proofSection] : []),
    ...closingSections,
  ];
}

/** Content blocks carry their anchor `id`; the stored doc does not. */
function omitId<T extends { id: string }>(block: T): Omit<T, "id"> {
  const copy: Partial<T> = { ...block };
  delete copy.id;
  return copy as Omit<T, "id">;
}

function intentSeed(copy: IntentPageContent) {
  const explain = stageBandData(copy.explain);
  const steps = omitId(copy.steps);
  const statement = omitId(copy.statement);
  const cards = omitId(copy.cards);
  const feature = omitId(copy.feature);
  const on = (data: unknown) => ({ enabled: true, data });
  return {
    schemaVersion: 1 as const,
    seo: { title: copy.metaTitle, description: copy.metaDescription },
    sections: {
      intro: on({ breadcrumbLabel: copy.breadcrumbLabel, ...copy.intro }),
      explain: on(explain),
      steps: on(steps),
      statement: on(statement),
      cards: on({ ...cards, numbered: cards.numbered ?? false }),
      feature: on({ ...feature, facts: feature.facts ?? [], points: feature.points ?? [] }),
      ...(copy.timeline && { timeline: on(omitId(copy.timeline)) }),
      ...(copy.koszt && { koszt: on(omitId(copy.koszt)) }),
      ...(copy.proof && { proof: on(omitId(copy.proof)) }),
      faq: on(copy.faq),
      related: on({ ...copy.related, call: copy.call }),
    },
  };
}

const intentPage = (key: string, label: string, copy: IntentPageContent) =>
  definePage({
    key,
    adminSlug: key,
    label,
    route: copy.path,
    sections: sectionsFor(copy),
    seed: () => intentSeed(copy),
  });

export const leczenieAlkoholizmuPage = intentPage(
  "leczenie-alkoholizmu",
  "Leczenie alkoholizmu",
  leczenieAlkoholizmuDefaults,
);
export const leczenieNarkomaniiPage = intentPage(
  "leczenie-narkomanii",
  "Leczenie narkomanii",
  leczenieNarkomaniiDefaults,
);
export const leczenieLekomaniiPage = intentPage(
  "leczenie-lekomanii",
  "Leczenie lekomanii",
  leczenieLekomaniiDefaults,
);
export const leczenieHazarduPage = intentPage(
  "leczenie-hazardu",
  "Leczenie hazardu",
  leczenieHazarduDefaults,
);
export const terapiaUzaleznienWarszawaPage = intentPage(
  "terapia-uzaleznien-warszawa",
  "Terapia uzależnień Warszawa",
  terapiaUzaleznienWarszawaDefaults,
);
export const dlaRodzinyPage = intentPage("dla-rodziny", "Dla rodziny", dlaRodzinyDefaults);
export const detoksIKwalifikacjaPage = intentPage(
  "detoks-i-kwalifikacja",
  "Detoks i kwalifikacja",
  detoksIKwalifikacjaDefaults,
);
