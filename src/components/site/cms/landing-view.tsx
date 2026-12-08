import { CmsSlot } from "@/components/site/cms/cms-slot";
import { Faq } from "@/components/site/sections/faq";
import { Hero } from "@/components/site/sections/hero";
import { Kontakt } from "@/components/site/sections/kontakt";
import { Koszt } from "@/components/site/sections/koszt";
import { Opinie } from "@/components/site/sections/opinie";
import { Osrodek } from "@/components/site/sections/osrodek";
import { PierwszyKontakt } from "@/components/site/sections/pierwszy-kontakt";
import { Pomagamy } from "@/components/site/sections/pomagamy";
import { Poradnik } from "@/components/site/sections/poradnik";
import { Program } from "@/components/site/sections/program";
import { TestPrzesiewowy } from "@/components/site/sections/test-przesiewowy";
import { Zespol } from "@/components/site/sections/zespol";
import { ContactPathProvider } from "@/components/site/ui/contact-path";
import { latestArticleDefaults } from "@/content/artykuly";
import {
  faqDefaults,
  familyOfferDefaults,
  heroDefaults,
  kosztDefaults,
  kontaktDefaults,
  osrodekDefaults,
  pierwszyKontaktDefaults,
  programDefaults,
  testDefaults,
  type ContactPath,
  type FamilyOffer,
  type HeroContent,
  type KosztContent,
  type OsrodekContent,
  type PomagamyContent,
} from "@/content/home";
import { opinieDefaults } from "@/content/opinie";
import { teamTeaserDefaults } from "@/content/team";
import { numberSections, type CmsPage } from "@/lib/cms/get-page";
import { resolveArticle, resolveFaq, resolveTeam, resolveTest } from "@/lib/cms/resolve";
import { getHomeGalleryPhotos } from "@/lib/queries/gallery";
import { getSiteContact } from "@/lib/queries/settings";
import { FAQ_FEATURED_MAX } from "@/lib/validations/content";

/* The stored shapes of the landing sections — see `cms/pages/landing.ts`. */
type HeroData = Pick<HeroContent, "eyebrow" | "title" | "lead" | "trust" | "image"> & {
  rpwdl: { statement?: string; number: string };
};
type PathData = Omit<ContactPath, "id" | "steps" | "note" | "secondaryLabel" | "secondaryHref"> & {
  steps: { title: string; body: string }[];
  note?: string;
  secondary: { label: string; href: string };
};
type KontaktData = { eyebrow: string; paths: PathData[]; familyOffer?: FamilyOffer };
type KosztData = Omit<KosztContent, "index">;
type OsrodekData = Pick<OsrodekContent, "eyebrow" | "title" | "body" | "stats" | "figures">;
type PomagamyData = Omit<PomagamyContent, "index">;
type CopyData = { eyebrow: string; title: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The homepage, rendered from its CMS doc — used by `/` and by the editor's
 * preview, so the preview is the site. Section order and everything not in
 * the doc (button labels, links, the closing Kontakt band, the footer) stay in code.
 */
export async function LandingView({ page }: { page: CmsPage }) {
  const s = page.sections;
  const numbers = numberSections(page);
  const data = <T,>(id: string) => s[id].data as T;

  const [test, article, team, faq, contact, homePhotos] = await Promise.all([
    resolveTest(s.test.data.testId),
    resolveArticle(s.poradnik.data.articleId),
    resolveTeam(s.zespol.data.teamIds, 4),
    resolveFaq(s.faq.data.faqIds, FAQ_FEATURED_MAX),
    getSiteContact(),
    // Like the resolvers: a DB error falls back (to the section's own figures).
    getHomeGalleryPhotos().catch((error) => {
      console.error("[home-gallery] falling back to the section's figures", error);
      return [];
    }),
  ]);

  const hero = data<HeroData>("hero");
  const kontakt = data<KontaktData>("kontakt");
  const zespol = data<CopyData & { lead: string; credentials?: string }>("zespol");
  const faqCopy = data<CopyData & { note: string }>("faq");
  const kontaktIndex = pad(Object.keys(numbers).length + 1);

  return (
    <ContactPathProvider>
      <CmsSlot page={page} id="hero">
        <Hero
          contact={contact}
          content={{
            ...heroDefaults,
            ...hero,
            rpwdl: { ...heroDefaults.rpwdl, ...hero.rpwdl },
          }}
        />
      </CmsSlot>

      {/*
        What we treat, before what happens when you ring: a visitor who searched
        for a kind of treatment looks for their own problem first.
      */}
      <CmsSlot page={page} id="pomagamy">
        <Pomagamy content={{ ...data<PomagamyData>("pomagamy"), index: numbers.pomagamy ?? "" }} />
      </CmsSlot>

      {/*
        The price and the way in, right after what we treat: the first question
        on the phone, and the slot the NFZ article used to hold.
      */}
      <CmsSlot page={page} id="koszt">
        <Koszt content={{ ...kosztDefaults, ...data<KosztData>("koszt"), index: numbers.koszt ?? "" }} />
      </CmsSlot>

      <CmsSlot page={page} id="osrodek">
        <Osrodek
          content={{ ...osrodekDefaults, ...data<OsrodekData>("osrodek"), index: numbers.osrodek ?? "" }}
          photos={homePhotos}
        />
      </CmsSlot>

      {/* Reviews right after the place: the proof a caller weighs before dialling. */}
      <CmsSlot page={page} id="opinie">
        <Opinie content={{ ...opinieDefaults, index: numbers.opinie ?? "" }} />
      </CmsSlot>

      <CmsSlot page={page} id="kontakt">
        <PierwszyKontakt
          content={{
            index: numbers.kontakt ?? "01",
            eyebrow: kontakt.eyebrow,
            // Older saved docs have no card yet: fall back to the defaults.
            familyOffer: { ...familyOfferDefaults, ...kontakt.familyOffer },
            paths: kontakt.paths.map((path, i) => ({
              ...path,
              // The path ids key the shared switch and the #test / #rodzina links.
              id: pierwszyKontaktDefaults.paths[i]?.id ?? "self",
              note: path.note ?? "",
              steps: path.steps.map((step, j) => ({ ...step, index: pad(j + 1) })),
              secondaryLabel: path.secondary.label,
              secondaryHref: path.secondary.href,
            })),
          }}
        />
      </CmsSlot>

      {/* Switched off since Dec 8, 2026; „Pierwszy kontakt” links to /testy instead. */}
      <CmsSlot page={page} id="test">
        <TestPrzesiewowy test={test} contact={contact} content={{ ...testDefaults, index: numbers.test ?? "" }} />
      </CmsSlot>

      {/* Switched off since Dec 8, 2026. When on: the picked (or newest) article, else the price list. */}
      <CmsSlot page={page} id="poradnik">
        {article ? (
          <Poradnik
            article={article}
            content={{ ...latestArticleDefaults, index: numbers.poradnik ?? "" }}
          />
        ) : (
          <Program contact={contact} content={{ ...programDefaults, index: numbers.poradnik ?? "" }} />
        )}
      </CmsSlot>

      <CmsSlot page={page} id="zespol">
        <Zespol
          members={team}
          content={{ ...teamTeaserDefaults, ...zespol, index: numbers.zespol ?? "" }}
        />
      </CmsSlot>

      <CmsSlot page={page} id="faq">
        <Faq
          items={faq.items}
          hasMore={faq.items.length < faq.total}
          content={{ ...faqDefaults, ...faqCopy, index: numbers.faq ?? "" }}
        />
      </CmsSlot>

      <Kontakt contact={contact} content={{ ...kontaktDefaults, index: kontaktIndex }} />
    </ContactPathProvider>
  );
}
