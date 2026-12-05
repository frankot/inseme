import { slugify } from "@/lib/slug";

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&nbsp;": " ",
};

const HEADING = /<(h[23])>([\s\S]*?)<\/\1>/g;

/** A heading's plain text, as its id is made from it. */
function headingText(inner: string): string {
  return inner.replace(/<[^>]+>/g, "").replace(/&(amp|quot|#39|lt|gt|nbsp);/g, (e) => ENTITIES[e] ?? e);
}

/**
 * Ids for one page's headings, in page order: slug of the text, and a repeated
 * heading gets „-2”, „-3”. Shared by the anchors in the body and the links in
 * the article's „W tym tekście” outline, so the two always agree.
 */
export function createHeadingIds(): (text: string) => string {
  const seen = new Map<string, number>();
  return (text) => {
    const base = slugify(text) || "sekcja";
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  };
}

/**
 * Gives every h2 and h3 in sanitised editor HTML an id made from its own text,
 * so the outline and the text itself can link to sections („#kiedy-…”). The
 * sanitiser keeps no attributes on headings, so the ids are added at render
 * time rather than stored.
 *
 * One instance per page, applied to its rich-text blocks in order. Renaming a
 * heading in the panel changes its id, so links typed into the text follow it
 * only if they are edited too; the outline follows by itself.
 */
export function createHeadingAnchors(): (html: string) => string {
  const idFor = createHeadingIds();
  return (html) =>
    html.replace(HEADING, (_match, tag: string, inner: string) => `<${tag} id="${idFor(headingText(inner))}">${inner}</${tag}>`);
}

/**
 * The ids `createHeadingAnchors` will give the headings of these rich-text
 * blocks, in order, as `[plain text, id]` pairs.
 */
export function headingIdsOf(richTextHtml: string[]): [string, string][] {
  const idFor = createHeadingIds();
  return richTextHtml.flatMap((html) =>
    [...html.matchAll(HEADING)].map(([, , inner]): [string, string] => {
      const text = headingText(inner);
      return [text, idFor(text)];
    }),
  );
}
