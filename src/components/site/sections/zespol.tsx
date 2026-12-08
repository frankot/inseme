import { Cta } from "@/components/site/ui/cta";
import { Section } from "@/components/site/ui/section";
import { TeamCard } from "@/components/site/ui/team-card";
import { teamTeaserDefaults, type TeamTeaserContent } from "@/content/team";
import type { TeamCardData } from "@/lib/queries/team";

/**
 * Four featured people on the homepage — a full row against the four stat
 * figures and four photographs the bands above it carry, and the same card
 * /zespol prints, so the row is a sample of that page rather than a smaller
 * variant of it. Unlike the other sections this one takes real rows — see
 * `getFeaturedTeam` — and removes itself when there are none, so an
 * unpopulated CMS leaves no gap between Program and Opinie rather than an
 * empty heading.
 */
export function Zespol({
  members,
  content = teamTeaserDefaults,
}: {
  members: TeamCardData[];
  content?: TeamTeaserContent;
}) {
  if (members.length === 0) return null;

  return (
    <Section
      id="zespol"
      index={content.index}
      label={content.eyebrow}
      title={content.title}
      lead={content.lead}
      action={<Cta href={content.href}>{content.linkLabel}</Cta>}
    >
      <div className="grid gap-gap [grid-template-columns:repeat(auto-fit,minmax(248px,1fr))]">
        {members.map((member, i) => (
          <TeamCard
            key={member.id}
            member={member}
            delay={i * 70}
            // The same card /zespol prints, at the same size: the teaser used
            // to square off the portrait and drop the biography, which made
            // the homepage row visibly shorter than the roster it links to.
            sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 25vw"
          />
        ))}
      </div>
      {/*
        Who is behind the faces: the qualifications a caller checks for, under
        the cards (Dec 8, 2026), as a band of equal cells under hairlines, like
        the Ośrodek numbers. One row on a desktop however long each item is (it
        wraps inside its cell, not onto a second row); two columns below that,
        an odd last item taking the full width.
      */}
      {content.credentials && (
        <ul className="m-0 mt-[clamp(32px,3.6vw,52px)] grid list-none grid-cols-2 gap-x-[clamp(20px,3vw,56px)] gap-y-6 p-0 desk:auto-cols-fr desk:grid-flow-col desk:grid-cols-none">
          {content.credentials
            .split("·")
            .map((item) => item.trim())
            .filter(Boolean)
            .map((item) => (
              <li
                key={item}
                className="border-t border-line-warm pt-[14px] font-heading text-[clamp(17px,1.35vw,20px)] leading-[1.3] tracking-[-0.015em] text-pretty text-ink-900 last:odd:col-span-2 desk:last:odd:col-span-1"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </li>
            ))}
        </ul>
      )}
    </Section>
  );
}
