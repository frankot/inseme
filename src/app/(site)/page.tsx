import type { Metadata } from "next";

import { LandingView } from "@/components/site/cms/landing-view";
import { JsonLd } from "@/components/site/ui/json-ld";
import { getCmsPage } from "@/lib/cms/get-page";
import { websiteJsonLd } from "@/lib/structured-data";

/**
 * The page is prerendered; a published CMS change, article, person or
 * question appears without a deploy because every admin action revalidates
 * this path. The one-day window is only a backstop: each time-based refresh
 * is a full ISR write whether or not anything changed, so a short window
 * costs writes on every crawl while doing nothing the actions don't already.
 */
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCmsPage("landing");
  return { title: seo.title, description: seo.description, alternates: { canonical: "/" } };
}

/**
 * The homepage is a summary with a hierarchy, not the whole site.
 *
 * Its one job is the phone call: the hero carries the call button, the
 * callback and the facts strip, because that is where almost every tap
 * happens. Below it (since Dec 8, 2026): what you treat, the place, the
 * reviews, what happens if you ring, the people, then the questions and the
 * form. The test and „Artykuł” (formerly „Z poradnika”) are switched off in the CMS. The copy and
 * the picks come from the CMS (`/admin/cms/strona-glowna`); the order is code.
 */
export default async function HomePage() {
  const page = await getCmsPage("landing");
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <LandingView page={page} />
    </>
  );
}
