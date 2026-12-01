import { sql } from "drizzle-orm";
import { json, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import type { ArticleCategory } from "@/lib/article-categories";
import type { Block } from "@/lib/blocks";
import type { ArticleInput } from "@/lib/validations/content";
import { contentStatus } from "./enums";
import { media } from "./media";
import { teamMembers } from "./team-members";

/** A reference listed under the article; `url` is empty for print-only sources. */
export type ArticleSource = { title: string; url: string };

export const articles = pgTable("articles", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt"),
  body: json("body").$type<Block[]>().notNull().default([]),
  /** Optional; shown as a compact list at the foot of the article. */
  sources: jsonb("sources").$type<ArticleSource[]>().notNull().default([]),
  /**
   * Values from `lib/article-categories.ts` — at least one to publish. Plain
   * text rather than an enum, so adding a category needs no migration; the
   * form's schema is what keeps unknown values out.
   */
  categories: text("categories").array().$type<ArticleCategory[]>().notNull().default(sql`'{}'::text[]`),
  /** Named person who reviewed the medical/factual content before publishing. */
  authorReviewer: text("author_reviewer"),
  /**
   * The team member who reviewed it, when they are on /zespol — the article
   * then carries their photo, role and a link to the bio (E-E-A-T, SEO plan
   * §3.1). `authorReviewer` stays for someone from outside the team.
   */
  reviewerId: uuid("reviewer_id").references(() => teamMembers.id, { onDelete: "set null" }),
  /**
   * Credit for an outside party the text was written with, printed as a note
   * at its foot — e.g. „Artykuł sporządzony przy udziale Kancelarii Prawnej
   * 5M Legal”. Stands in for a reviewer at the publish gate.
   */
  contributionNote: text("contribution_note"),
  coverImageId: uuid("cover_image_id").references(() => media.id, { onDelete: "set null" }),
  status: contentStatus("status").notNull().default("draft"),
  /**
   * Edits saved on a published record without publishing them: the whole
   * form, as the editor left it. The site keeps reading the columns above
   * until „Opublikuj zmiany” copies this over them; null when there are none.
   */
  pendingChanges: jsonb("pending_changes").$type<ArticleInput>(),
  pendingUpdatedAt: timestamp("pending_updated_at", { withTimezone: true }),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;
