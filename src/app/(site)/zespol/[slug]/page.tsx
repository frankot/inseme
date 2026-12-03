import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageIntro } from "@/components/site/chrome/page-intro";
import { SubpageLayout } from "@/components/site/chrome/subpage-layout";
import { Container } from "@/components/site/ui/container";
import { Reveal } from "@/components/site/ui/reveal";
import { JsonLd } from "@/components/site/ui/json-ld";
import { SiteImage } from "@/components/site/ui/site-image";
import { initials, TeamCard } from "@/components/site/ui/team-card";
import { teamMemberPageDefaults as copy, teamPageDefaults } from "@/content/team";
import { getSiteContact } from "@/lib/queries/settings";
import {
  getPublishedTeam,
  getTeamMemberBySlug,
  getTeamSlugs,
  type TeamMemberDetail,
} from "@/lib/queries/team";
import { personJsonLd } from "@/lib/structured-data";

/**
 * Published members are known at build time, so their pages are prerendered.
 * Anything added later renders on first request and is then cached. Every
 * page lists the other members too, so the admin actions revalidate all of
 * them on any edit; the one-day window is the backstop.
 */
export const revalidate = 86400;

export async function generateStaticParams() {
  const slugs = await getTeamSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * The name and the first role ("superwizor ośrodka · psychoterapeuta · …" →
 * "superwizor ośrodka", without a bracketed aside), with the brand only while
 * the whole stays within the ~60 characters Google shows.
 */
function memberTitle(name: string, role: string | null): string {
  const firstRole = role?.split("·")[0].replace(/\s*\(.*?\)/g, "").trim();
  if (!firstRole) return `${name} | Zespół Insieme`;
  const options = [
    `${name} — ${firstRole} | Zespół Insieme`,
    `${name} — ${firstRole} | Insieme`,
    `${name} — ${firstRole}`,
  ];
  return options.find((option) => option.length <= TITLE_MAX) ?? `${name} | Zespół Insieme`;
}

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/** Whole sentences that fit; failing that, whole words and an ellipsis. */
function clampDescription(text: string): string {
  if (text.length <= DESCRIPTION_MAX) return text;
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > DESCRIPTION_MAX) break;
    out += sentence;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = text.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]$/, "")}…`;
}

export async function generateMetadata(
  props: PageProps<"/zespol/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) return { title: copy.notFoundTitle };

  return {
    title: memberTitle(member.name, member.role),
    description: member.shortBio
      ? clampDescription(member.shortBio)
      : teamPageDefaults.metaDescription,
    alternates: { canonical: `/zespol/${member.slug}` },
  };
}

export default async function TeamMemberPage(props: PageProps<"/zespol/[slug]">) {
  const { slug } = await props.params;
  const member = await getTeamMemberBySlug(slug);
  if (!member) notFound();

  const others = (await getPublishedTeam()).filter((row) => row.slug !== slug);

  return (
    <SubpageLayout intro={false}>
      <JsonLd data={personJsonLd(member)} />
      <PageIntro
        eyebrow={copy.eyebrow}
        title={member.name}
        breadcrumb={[
          { label: copy.breadcrumbHome, href: "/" },
          { label: copy.breadcrumbTeam, href: "/zespol" },
          { label: member.name },
        ]}
        className="pb-section-sm"
      >
        {member.role && (
          <p className="mt-[clamp(14px,1.6vw,22px)] text-eyebrow uppercase tracking-[0.2em] text-clay-600">
            {member.role}
          </p>
        )}
      </PageIntro>

      <Container className="pb-section-lg">
        <div className="grid items-start gap-[clamp(28px,4vw,72px)] [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))] tab:[grid-template-columns:minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal className="tab:sticky tab:top-[calc(var(--nav-h-sticky)+32px)]">
            <Portrait member={member} />

            {member.qualifications && (
              <div className="mt-[clamp(20px,2.2vw,30px)] border-t border-line pt-4">
                <span className="text-eyebrow uppercase tracking-[0.2em] text-clay-600">
                  {copy.qualificationsLabel}
                </span>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-ink-500">
                  {member.qualifications}
                </p>
              </div>
            )}

            {member.licenses.length > 0 && (
              <div className="mt-[clamp(20px,2.2vw,30px)] border-t border-line pt-4">
                <span className="text-eyebrow uppercase tracking-[0.2em] text-clay-600">
                  {copy.licensesLabel}
                </span>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {member.licenses.map((license) => (
                    <li
                      key={`${license.name}-${license.number}`}
                      className="text-[15px] leading-[1.6] text-ink-500"
                    >
                      {license.name}
                      {license.number && (
                        <span className="block text-meta tabular-nums text-ink-300">
                          {copy.licenseNumberPrefix} {license.number}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <Reveal delay={70}>
            {/* The bio's own headings ("Czym się zajmuję") are h3, written in the
                admin; this keeps the outline from jumping h1 → h3. */}
            <h2 className="sr-only">{copy.bioHeading}</h2>
            {member.shortBio && (
              <p className="mb-[clamp(22px,2.4vw,34px)] max-w-[32em] text-pretty font-heading text-[clamp(19px,1.8vw,25px)] leading-[1.4] tracking-[-0.022em] font-light text-ink-900">
                {member.shortBio}
              </p>
            )}

            {member.longBio && (
              // Sanitised on write by `sanitizeRichText` in the save action.
              <div
                className="rich-text max-w-[38em]"
                dangerouslySetInnerHTML={{ __html: member.longBio }}
              />
            )}
          </Reveal>
        </div>

        <Cta />

        {others.length > 0 && <Others members={others} />}
      </Container>
    </SubpageLayout>
  );
}

function Portrait({ member }: { member: TeamMemberDetail }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-stone">
      {member.photo ? (
        <SiteImage
          src={member.photo.url}
          alt={member.photo.altText ?? member.name}
          fill
          preload
          sizes="(max-width: 767px) 100vw, 40vw"
          className="object-cover object-top saturate-[.92]"
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center font-heading text-[clamp(56px,7vw,96px)] font-light tracking-[-0.03em] text-clay-300"
        >
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

async function Cta() {
  const contact = await getSiteContact();
  return (
    <Reveal className="mt-section flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border border-line bg-sand p-[clamp(22px,2.4vw,34px)]">
      <div className="max-w-[34em]">
        <h2 className="mb-2.5 font-heading text-heading text-ink-900">
          {copy.ctaTitle}
        </h2>
        <p className="text-[15px] leading-[1.7] text-ink-400">{copy.ctaBody}</p>
      </div>
      <a
        href={`tel:${contact.phoneHref}`}
        className="link-arrow bg-ink-900 px-[26px] py-[15px] text-[15px] tabular-nums text-bone transition-colors hover:bg-ink-700"
      >
        <span>Zadzwoń: {contact.phone}</span>
        <span aria-hidden className="text-[14px]">
          →
        </span>
      </a>
    </Reveal>
  );
}

function Others({ members }: { members: Awaited<ReturnType<typeof getPublishedTeam>> }) {
  return (
    <section className="mt-section border-t border-line pt-[clamp(28px,3.2vw,48px)]">
      <div className="mb-[clamp(20px,2.4vw,32px)] flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <h2 className="font-heading text-display-sm text-ink-900">
          {copy.othersTitle}
        </h2>
        <Link
          href="/zespol"
          className="link-arrow text-[14.5px] text-sage-600 transition-colors hover:text-sage-700"
        >
          <span>{copy.backLabel}</span>
          <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="grid gap-gap [grid-template-columns:repeat(auto-fit,minmax(212px,1fr))]">
        {members.slice(0, 4).map((other, i) => (
          <TeamCard
            key={other.id}
            member={other}
            delay={i * 70}
            sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 25vw"
          />
        ))}
      </div>
    </section>
  );
}
