import { z } from "zod";

import { ARTICLE_CATEGORY_VALUES } from "@/lib/article-categories";
import { blocksSchema } from "@/lib/blocks";
import { FAQ_CATEGORY_VALUES } from "@/lib/faq-categories";
import { slugPattern } from "@/lib/slug";

/**
 * These schemas are shared by the forms (react-hook-form resolver) and the
 * server actions, so they stay transform-free: input and output types must
 * match or the resolver's generics diverge. Empty string → NULL happens in the
 * actions via `emptyToNull`.
 */
export function emptyToNull(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

const optionalText = z.string().trim().max(2000).optional();
const optionalLongText = z.string().trim().max(20000).optional();
const optionalUrl = z.union([z.literal(""), z.url("Nieprawidłowy adres URL.")]).optional();

const slugField = z
  .string()
  .trim()
  .min(1, "Podaj adres URL (slug).")
  .max(96)
  .regex(slugPattern, "Slug może zawierać tylko małe litery, cyfry i myślniki.");

const metaFields = {
  metaTitle: z.string().trim().max(70, "Maksymalnie 70 znaków.").optional(),
  metaDescription: z.string().trim().max(180, "Maksymalnie 180 znaków.").optional(),
};

export const settingsSchema = z.object({
  phone: optionalText,
  secondaryPhone: optionalText,
  email: z.union([z.literal(""), z.email("Nieprawidłowy adres e-mail.")]).optional(),
  address: optionalText,
  hours: optionalText,
  whatsapp: optionalText,
  socialLinks: z.object({
    facebook: optionalUrl,
    instagram: optionalUrl,
    youtube: optionalUrl,
    linkedin: optionalUrl,
  }),
  privacyNote: optionalText,
  consentBannerText: optionalText,
  defaultOgImageId: z.uuid().nullable(),
});

/** One licence row in the team form. A number is optional — not every certificate has one. */
export const teamLicenseSchema = z.object({
  name: z.string().trim().min(1, "Podaj nazwę licencji lub certyfikatu.").max(200),
  number: z.string().trim().max(100),
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(1, "Podaj imię i nazwisko.").max(120),
  slug: slugField,
  role: optionalText,
  qualifications: optionalText,
  licenses: z.array(teamLicenseSchema).max(10, "Maksymalnie 10 licencji."),
  shortBio: optionalText,
  longBio: optionalLongText,
  photoId: z.uuid().nullable(),
  sortOrder: z.number().int().min(0).max(9999),
});

/** How many questions the homepage FAQ section can feature (CMS: Strona główna › Pytania). */
export const FAQ_FEATURED_MAX = 6;

export const faqItemSchema = z.object({
  question: z.string().trim().min(1, "Podaj pytanie.").max(300),
  answer: z.string().trim().min(1, "Podaj odpowiedź.").max(20000),
  category: z.enum(FAQ_CATEGORY_VALUES, { message: "Wybierz kategorię." }),
  sortOrder: z.number().int().min(0).max(9999),
});

/**
 * One source row in the article form. The address is optional (a printed
 * source has none) and web-only: it becomes a link on the public page.
 */
export const articleSourceSchema = z.object({
  title: z.string().trim().min(1, "Podaj nazwę źródła.").max(300),
  url: z.union([
    z.literal(""),
    z.url({ protocol: /^https?$/, error: "Podaj adres zaczynający się od https://." }),
  ]),
});

export const articleSchema = z.object({
  title: z.string().trim().min(1, "Podaj tytuł.").max(200),
  slug: slugField,
  excerpt: z.string().trim().max(400, "Maksymalnie 400 znaków.").optional(),
  body: blocksSchema,
  sources: z.array(articleSourceSchema).max(30, "Maksymalnie 30 źródeł."),
  /** Optional while drafting; publishing needs at least one (see the article actions). */
  categories: z
    .array(z.enum(ARTICLE_CATEGORY_VALUES, { message: "Nieznana kategoria." }))
    .max(ARTICLE_CATEGORY_VALUES.length)
    .refine((list) => new Set(list).size === list.length, "Kategoria powtarza się."),
  authorReviewer: optionalText,
  reviewerId: z.uuid().nullable(),
  contributionNote: optionalText,
  coverImageId: z.uuid().nullable(),
  ...metaFields,
});

/**
 * A photo is described, not titled — the caption is what a visitor reads under
 * the tile, and `altText` is the separate screen-reader line. Both optional:
 * `galleryAlt()` falls back one to the other, then to a generic label.
 */
export const galleryPhotoSchema = z.object({
  altText: z.string().trim().max(300, "Maksymalnie 300 znaków.").optional(),
  description: z.string().trim().max(600, "Maksymalnie 600 znaków.").optional(),
  sortOrder: z.number().int().min(0).max(9999),
});

/** One uploaded WebP variant, as the browser reports it back. */
export const galleryVariantSchema = z.object({
  key: z.string().min(1).max(255),
  url: z.url(),
  width: z.number().int().positive().max(20000),
  height: z.number().int().positive().max(20000),
  size: z.number().int().positive(),
});

export const galleryPhotoCreateSchema = z.object({
  full: galleryVariantSchema,
  thumb: galleryVariantSchema,
  altText: z.string().trim().max(300).optional(),
  description: z.string().trim().max(600).optional(),
});

/** The whole visible order, committed after a drag or a nudge. */
export const galleryReorderSchema = z.object({
  ids: z.array(z.uuid()).min(1).max(2000),
});

export const mediaAltTextSchema = z.object({
  id: z.uuid(),
  altText: z.string().trim().max(300).optional(),
});

export type SettingsInput = z.infer<typeof settingsSchema>;
export type TeamMemberInput = z.infer<typeof teamMemberSchema>;
export type FaqItemInput = z.infer<typeof faqItemSchema>;
export type ArticleInput = z.infer<typeof articleSchema>;
export type GalleryPhotoInput = z.infer<typeof galleryPhotoSchema>;
export type GalleryPhotoCreateInput = z.infer<typeof galleryPhotoCreateSchema>;
