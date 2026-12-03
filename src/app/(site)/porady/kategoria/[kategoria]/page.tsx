import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CategoryFilter } from "@/components/site/article/category-filter";
import { SubpageLayout } from "@/components/site/chrome/subpage-layout";
import { ArticleCard } from "@/components/site/ui/article-card";
import { Container } from "@/components/site/ui/container";
import { JsonLd } from "@/components/site/ui/json-ld";
import { artykulyPageDefaults as copy } from "@/content/artykuly";
import {
  articleCategoryHref,
  articleCategoryInfo,
  CATEGORY_INDEX_MIN,
  isArticleCategory,
} from "@/lib/article-categories";
import { countCategories, getPublishedArticles } from "@/lib/queries/articles";
import { categoryPageJsonLd } from "@/lib/structured-data";

/**
 * One category of the poradnik: the same list as /porady, filtered, under a
 * heading of its own — a page Google can rank for the topic. A category with
 * nothing published is a 404 rather than an empty page; one with a single
 * article stays out of the index (`CATEGORY_INDEX_MIN`).
 */

/** Prerendered; revalidated by the admin actions, one-day backstop — see the homepage. */
export const revalidate = 86400;

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return countCategories(articles).map(({ value }) => ({ kategoria: value }));
}

/** The category and its published articles, or null for an unknown or empty one. */
async function loadCategory(value: string) {
  if (!isArticleCategory(value)) return null;
  const info = articleCategoryInfo(value);
  const all = await getPublishedArticles();
  const articles = all.filter((article) => article.categories.includes(value));
  if (!info || articles.length === 0) return null;
  return { value, info, all, articles };
}

export async function generateMetadata(
  props: PageProps<"/porady/kategoria/[kategoria]">,
): Promise<Metadata> {
  const { kategoria } = await props.params;
  const category = await loadCategory(kategoria);
  if (!category) return { title: copy.metaTitle };

  return {
    title: copy.categoryMetaTitle(category.info.heading),
    description: category.info.description,
    alternates: { canonical: articleCategoryHref(category.value) },
    ...(category.articles.length < CATEGORY_INDEX_MIN && {
      robots: { index: false, follow: true },
    }),
  };
}

export default async function CategoryPage(props: PageProps<"/porady/kategoria/[kategoria]">) {
  const { kategoria } = await props.params;
  const category = await loadCategory(kategoria);
  if (!category) notFound();
  const { value, info, all, articles } = category;

  return (
    <SubpageLayout
      eyebrow={copy.eyebrow}
      title={info.heading}
      lead={info.lead}
      breadcrumb={[
        { label: copy.breadcrumbHome, href: "/" },
        { label: copy.breadcrumbLabel, href: "/porady" },
        { label: info.label },
      ]}
    >
      <JsonLd
        data={categoryPageJsonLd({
          path: articleCategoryHref(value),
          heading: info.heading,
          description: info.description,
          articles,
        })}
      />
      <Container className="pb-section-lg">
        <CategoryFilter
          categories={countCategories(all)}
          total={all.length}
          active={value}
          className="mb-[clamp(28px,3.4vw,48px)]"
        />
        <div className="grid gap-gap [grid-template-columns:repeat(auto-fill,minmax(248px,1fr))]">
          {articles.map((article, i) => (
            <ArticleCard
              key={article.id}
              article={article}
              delay={(i % 4) * 70}
              sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 25vw"
              headingLevel={2}
            />
          ))}
        </div>
      </Container>
    </SubpageLayout>
  );
}
