import { f, paragraphs, points } from "@/cms/fields";
import type { StageBand } from "@/content/program";

/**
 * Field groups used by more than one page: the stage band (/program's stages
 * and the intent pages' 01), the plain titled point, and „Koszt i terminy”
 * (the homepage and the service pages).
 */

export const stageBandFields = {
  meta: f.text("Nadtytuł", { max: 40, optional: true }),
  title: f.text("Tytuł", { max: 90 }),
  intro: paragraphs("Wstęp", 1, 3, "Pierwszy akapit jest większy."),
  pointsTitle: f.text("Nagłówek listy", { max: 60, optional: true }),
  points: points("Punkty", 1, 8, "optional"),
  closing: f.list("Zakończenie", f.textarea("Akapit", { max: 400 }), {
    max: 2,
    hint: "Wyróżnione zdania pod listą.",
  }),
  link: f.link("Link", { optional: true }),
};

/** The editable part of a stage band — `id` stays in code (it is the anchor). */
export function stageBandData(band: StageBand) {
  return {
    meta: band.meta,
    title: band.title,
    intro: band.intro,
    pointsTitle: band.pointsTitle,
    points: band.points,
    closing: band.closing ?? [],
    link: band.link,
  };
}

/** „Koszt i terminy”: steps with a price, and a short NFZ / Insieme table. */
export const kosztFields = f.group("Koszt i terminy", {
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
});
