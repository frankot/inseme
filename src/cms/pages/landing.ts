import { definePage, defineSection } from "@/cms/define";
import { f } from "@/cms/fields";
import {
  faqDefaults,
  familyOfferDefaults,
  heroDefaults,
  kosztDefaults,
  osrodekDefaults,
  pierwszyKontaktDefaults,
  pomagamyDefaults,
} from "@/content/home";
import { teamTeaserDefaults } from "@/content/team";
import { FAQ_FEATURED_MAX } from "@/lib/validations/content";

/**
 * The homepage (plans/CMS_PLAN.md §7). Kontakt (08) and the footer stay in
 * code until a global phase; Opinie is listed but locked — the reviews are
 * hardcoded verbatim quotes and are not editable here yet.
 *
 * The order here is the order on the page and of its numbers. Since Dec 8,
 * 2026 (plans/INSIEME_ZMIANY_STRON_2026-12-03.md): what we treat, the place,
 * the reviews, then the first contact, the team and the questions. The test
 * and „Z poradnika” are switched off in the published doc, not deleted, so
 * the owner can switch them back on.
 */

export const LANDING_TITLE = "Ośrodek leczenia uzależnień Warszawa – Magdalenka | Insieme";
export const LANDING_DESCRIPTION =
  "Prywatny ośrodek leczenia uzależnień w Magdalence pod Warszawą. 28 dni terapii stacjonarnej, pomoc w organizacji detoksu, wsparcie rodziny. Tel. 669 916 005.";

const titledItem = (max: number) =>
  f.group("Punkt", {
    title: f.text("Tytuł", { max: 90 }),
    body: f.textarea("Treść", { max }),
  });

/** A step of „Pierwszy kontakt”, with an optional time label over its title. */
const stepItem = f.group("Krok", {
  title: f.text("Tytuł", { max: 90 }),
  when: f.text("Kiedy", { max: 60, optional: true, hint: "Mały napis nad tytułem, np. „dziś” albo „3 doby”." }),
  body: f.textarea("Treść", { max: 400 }),
});

const contactPath = f.group("Ścieżka", {
  tabLabel: f.text("Etykieta przełącznika", { max: 30 }),
  cardTitle: f.text("Tytuł karty", { max: 60 }),
  cardBody: f.textarea("Opis karty", { max: 300 }),
  chooseLabel: f.text("Napis na karcie (niewybrana)", { max: 40 }),
  selectedLabel: f.text("Napis na karcie (wybrana)", { max: 40 }),
  title: f.text("Tytuł sekcji", { max: 90 }),
  lead: f.textarea("Wstęp", { max: 400 }),
  points: f.list("Obietnice", titledItem(300), { min: 1, max: 4, titleKey: "title" }),
  steps: f.list("Kroki", stepItem, {
    min: 1,
    max: 6,
    titleKey: "title",
    hint: "Numery kroków nadawane są automatycznie.",
  }),
  note: f.text("Notka przy przycisku", { max: 120, optional: true }),
  ctaLabel: f.text("Przycisk telefonu", { max: 30 }),
  secondary: f.link("Drugi link"),
});

export const landingPage = definePage({
  key: "landing",
  adminSlug: "strona-glowna",
  label: "Strona główna",
  route: "/",
  sections: [
    defineSection({
      id: "hero",
      label: "Hero",
      canDisable: false,
      fields: f.group("Hero", {
        eyebrow: f.text("Nadtytuł", { max: 90 }),
        title: f.textarea("Tytuł", { max: 90 }),
        lead: f.textarea("Wstęp", { max: 400 }),
        trust: f.list("Pasek faktów pod przyciskami", f.text("Fakt", { max: 40 }), {
          max: 5,
          hint: "Krótkie, konkretne fakty, np. „28 dni terapii”, „bez skierowania”.",
        }),
        rpwdl: f.group("Wpis do RPWDL", {
          statement: f.text("Zdanie nad numerem", { max: 90, optional: true }),
          number: f.text("Numer w RPWDL", { max: 20 }),
        }),
        image: f.image("Zdjęcie w tle"),
      }),
    }),
    defineSection({
      id: "pomagamy",
      label: "W czym pomagamy",
      numbered: true,
      fields: f.group("W czym pomagamy", {
        eyebrow: f.text("Nadtytuł", { max: 40 }),
        title: f.textarea("Tytuł", { max: 90 }),
        lead: f.textarea("Wstęp", { max: 400 }),
        link: f.link("Link przy wstępie", { optional: true, hint: "np. /program" }),
        items: f.list(
          "Wiersze",
          f.group("Wiersz", {
            title: f.text("Tytuł", { max: 60 }),
            body: f.textarea("Opis", { max: 200 }),
            link: f.link("Link do strony", {
              optional: true,
              hint: "Ścieżka strony, np. /leczenie-alkoholizmu",
            }),
          }),
          {
            min: 3,
            max: 8,
            titleKey: "title",
            hint: "Wiersz bez linku jest zwykłym tekstem. Tekst linku to fraza, pod którą szuka się strony, np. „Odwyk alkoholowy”.",
          },
        ),
      }),
    }),
    defineSection({
      id: "koszt",
      label: "Koszt i terminy",
      numbered: true,
      fields: f.group("Koszt i terminy", {
        eyebrow: f.text("Nadtytuł", { max: 40 }),
        title: f.textarea("Tytuł", { max: 90 }),
        lead: f.textarea("Wstęp", { max: 400 }),
        link: f.link("Link przy wstępie", { hint: "np. /cennik" }),
        steps: f.list(
          "Kroki z ceną",
          f.group("Krok", {
            title: f.text("Tytuł", { max: 60 }),
            price: f.text("Cena", { max: 30, hint: "np. „250 zł” albo „bezpłatnie”" }),
            priceNote: f.text("Pod ceną", { max: 60, optional: true }),
            body: f.textarea("Opis", { max: 400 }),
            link: f.link("Link", { optional: true, hint: "np. /cennik/konsultacja-u-psychoterapeuty" }),
          }),
          { min: 2, max: 4, titleKey: "title" },
        ),
        compareTitle: f.text("Tytuł porównania", { max: 60 }),
        compare: f.list(
          "Porównanie NFZ i Insieme",
          f.group("Wiersz", {
            label: f.text("Co porównujemy", { max: 40 }),
            nfz: f.text("NFZ", { max: 80 }),
            insieme: f.text("Insieme", { max: 80 }),
          }),
          { min: 2, max: 6, titleKey: "label", hint: "Same fakty, bez „lepiej” (art. 14)." },
        ),
        compareNote: f.textarea("Pod porównaniem", { max: 300, optional: true }),
        nfzLink: f.link("Link do artykułu o NFZ"),
      }),
    }),
    defineSection({
      id: "osrodek",
      label: "Ośrodek",
      numbered: true,
      fields: f.group("Ośrodek", {
        eyebrow: f.text("Nadtytuł", { max: 40 }),
        title: f.textarea("Tytuł", { max: 120 }),
        body: f.textarea("Opis", { max: 500 }),
        stats: f.list(
          "Liczby",
          f.group("Liczba", {
            value: f.text("Wartość", { max: 12 }),
            label: f.text("Podpis", { max: 40 }),
          }),
          { max: 4, titleKey: "value" },
        ),
        // No photo fields: the mosaic shows the gallery photos starred in
        // /admin/gallery (up to four, in gallery order), with the figures in
        // `osrodekDefaults` as the fallback while none are.
      }),
    }),
    defineSection({
      id: "opinie",
      label: "Opinie",
      numbered: true,
      locked:
        "Opinie to cytaty z Google i osrodkiterapii.pl, wpisane w kodzie (content/opinie.ts). Edycja w CMS — wkrótce.",
      fields: f.group("Opinie", {}),
    }),
    defineSection({
      id: "kontakt",
      label: "Pierwszy kontakt",
      numbered: true,
      fields: f.group("Pierwszy kontakt", {
        eyebrow: f.text("Nadtytuł", { max: 40 }),
        paths: f.list("Ścieżki", contactPath, {
          min: 2,
          max: 2,
          fixedLabels: ["Dla siebie", "Dla bliskiej osoby"],
        }),
        familyOffer: f.group(
          "Karta konsultacji dla bliskich",
          {
            title: f.text("Tytuł", { max: 60 }),
            price: f.text("Cena", { max: 30 }),
            priceNote: f.text("Pod ceną", { max: 80 }),
            body: f.textarea("Opis", { max: 300 }),
            link: f.link("Link", { hint: "np. /cennik/konsultacja-dla-bliskich" }),
            callbackLabel: f.text("Przycisk prośby o telefon", { max: 40 }),
          },
          { hint: "Widoczna tylko w ścieżce „Dla bliskiej osoby”, pod krokami." },
        ),
      }),
    }),
    defineSection({
      id: "test",
      label: "Test przesiewowy",
      numbered: true,
      fields: f.group("Test przesiewowy", {
        testId: f.ref("Test na stronie głównej", "test", {
          hint: "Puste = test „Czy to już problem?”. Tytuł i opis pochodzą z samego testu.",
        }),
      }),
    }),
    defineSection({
      id: "poradnik",
      label: "Z poradnika",
      numbered: true,
      fields: f.group("Z poradnika", {
        articleId: f.ref("Artykuł", "article", {
          hint: "Puste = najnowszy opublikowany artykuł. Bez artykułów sekcja pokazuje program i ceny.",
        }),
      }),
    }),
    defineSection({
      id: "zespol",
      label: "Zespół",
      numbered: true,
      fields: f.group("Zespół", {
        eyebrow: f.text("Nadtytuł", { max: 40 }),
        title: f.text("Tytuł", { max: 90 }),
        lead: f.textarea("Wstęp", { max: 500 }),
        credentials: f.text("Linijka kwalifikacji", {
          max: 220,
          optional: true,
          hint: "Punkty rozdziel znakiem „·”, np. „Dwoje lekarzy psychiatrów · superwizor…”.",
        }),
        teamIds: f.ref("Osoby", "team", {
          multiple: true,
          max: 4,
          hint: "Puste = pierwsze cztery osoby według kolejności w Zespole.",
        }),
      }),
    }),
    defineSection({
      id: "faq",
      label: "Pytania",
      numbered: true,
      fields: f.group("Pytania", {
        eyebrow: f.text("Nadtytuł", { max: 40 }),
        title: f.text("Tytuł", { max: 90 }),
        note: f.textarea("Notka", { max: 300 }),
        faqIds: f.ref("Pytania na stronie głównej", "faq", {
          multiple: true,
          max: FAQ_FEATURED_MAX,
          hint: `Do ${FAQ_FEATURED_MAX}. Puste = pierwsze pytania według kolejności w FAQ.`,
        }),
      }),
    }),
  ],
  seed: () => ({
    schemaVersion: 1,
    seo: { title: LANDING_TITLE, description: LANDING_DESCRIPTION },
    sections: {
      hero: {
        enabled: true,
        data: {
          eyebrow: heroDefaults.eyebrow,
          title: heroDefaults.title,
          lead: heroDefaults.lead,
          trust: heroDefaults.trust,
          rpwdl: { statement: heroDefaults.rpwdl.statement, number: heroDefaults.rpwdl.number },
          image: heroDefaults.image,
        },
      },
      // Off in the seed: a section added after the page was saved takes its
      // seed (`normalizeDoc`), so shipping this code changes nothing on the
      // site until an editor reads the copy and switches the section on.
      pomagamy: {
        enabled: false,
        data: {
          eyebrow: pomagamyDefaults.eyebrow,
          title: pomagamyDefaults.title,
          lead: pomagamyDefaults.lead,
          link: pomagamyDefaults.link,
          items: pomagamyDefaults.items,
        },
      },
      koszt: {
        enabled: true,
        data: {
          eyebrow: kosztDefaults.eyebrow,
          title: kosztDefaults.title,
          lead: kosztDefaults.lead,
          link: kosztDefaults.link,
          steps: kosztDefaults.steps.map((step) => ({ ...step })),
          compareTitle: kosztDefaults.compareTitle,
          compare: kosztDefaults.compare.map((row) => ({ ...row })),
          compareNote: kosztDefaults.compareNote,
          nfzLink: kosztDefaults.nfzLink,
        },
      },
      kontakt: {
        enabled: true,
        data: {
          eyebrow: pierwszyKontaktDefaults.eyebrow,
          paths: pierwszyKontaktDefaults.paths.map((path) => ({
            tabLabel: path.tabLabel,
            cardTitle: path.cardTitle,
            cardBody: path.cardBody,
            chooseLabel: path.chooseLabel,
            selectedLabel: path.selectedLabel,
            title: path.title,
            lead: path.lead,
            points: path.points,
            steps: path.steps.map(({ title, body }) => ({ title, body })),
            note: path.note || undefined,
            ctaLabel: path.ctaLabel,
            secondary: { label: path.secondaryLabel, href: path.secondaryHref },
          })),
          familyOffer: { ...familyOfferDefaults },
        },
      },
      test: { enabled: true, data: { testId: null } },
      osrodek: {
        enabled: true,
        data: {
          eyebrow: osrodekDefaults.eyebrow,
          title: osrodekDefaults.title,
          body: osrodekDefaults.body,
          stats: osrodekDefaults.stats,
          figures: osrodekDefaults.figures,
        },
      },
      poradnik: { enabled: true, data: { articleId: null } },
      zespol: {
        enabled: true,
        data: {
          eyebrow: teamTeaserDefaults.eyebrow,
          title: teamTeaserDefaults.title,
          lead: teamTeaserDefaults.lead,
          credentials: teamTeaserDefaults.credentials,
          teamIds: [],
        },
      },
      opinie: { enabled: true, data: {} },
      faq: {
        enabled: true,
        data: {
          eyebrow: faqDefaults.eyebrow,
          title: faqDefaults.title,
          note: faqDefaults.note,
          faqIds: [],
        },
      },
    },
  }),
});

