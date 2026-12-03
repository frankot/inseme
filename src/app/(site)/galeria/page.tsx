import type { Metadata } from "next";

import { SubpageLayout } from "@/components/site/chrome/subpage-layout";
import { Container } from "@/components/site/ui/container";
import { GalleryGrid } from "@/components/site/ui/gallery-grid";
import { Pagination } from "@/components/site/ui/pagination";
import { galeriaPageDefaults as copy } from "@/content/galeria";
import { getGalleryPage, parsePageParam } from "@/lib/queries/gallery";

/**
 * Each page of the gallery is its own canonical — they show different photos,
 * so pointing page 3 at page 1 would tell Google to drop them. Page 1 is the
 * bare URL, matching what `Pagination` links to.
 *
 * Pages 2+ are photos with no text of their own, so they stay out of the index
 * (noindex, follow): the site audit flagged them as thin, with page 1's
 * description repeated. Their links are still followed.
 */
export async function generateMetadata(props: PageProps<"/galeria">): Promise<Metadata> {
  const page = parsePageParam((await props.searchParams).page);
  return {
    title: page > 1 ? `${copy.metaTitle} — strona ${page}` : copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: page > 1 ? `/galeria?page=${page}` : "/galeria" },
    ...(page > 1 && { robots: { index: false, follow: true } }),
  };
}

/**
 * Reading `?page=` makes this route dynamic — search params only exist on a
 * live request. Nothing behind it is cached (see `getGalleryPage`), so each
 * view pays two indexed queries — and writes nothing to the ISR cache.
 */
export default async function GaleriaPage(props: PageProps<"/galeria">) {
  const params = await props.searchParams;
  const { photos, page, pageCount, total } = await getGalleryPage(parsePageParam(params.page));

  return (
    <SubpageLayout
      eyebrow={copy.eyebrow}
      title={copy.title}
      lead={copy.lead}
      breadcrumb={[{ label: copy.breadcrumbHome, href: "/" }, { label: copy.breadcrumbLabel }]}
    >
      <Container className="pb-section-lg">
        {total === 0 ? (
          <p className="max-w-[34em] border-t border-line pt-[clamp(24px,3vw,40px)] text-body-lg text-ink-300">
            {copy.emptyNote}
          </p>
        ) : (
          <>
            <GalleryGrid photos={photos} />
            <Pagination
              page={page}
              pageCount={pageCount}
              // Page 1 is the bare URL, so the canonical entry point has no
              // query string to duplicate it.
              hrefFor={(target) => (target === 1 ? "/galeria" : `/galeria?page=${target}`)}
              labels={copy.pagination}
              className="mt-section-sm"
            />
          </>
        )}
      </Container>
    </SubpageLayout>
  );
}
