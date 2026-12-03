import { IntentView, intentMetadata } from "@/components/site/intent/intent-page";
import { leczenieLekomaniiDefaults as defaults } from "@/content/intent/leczenie-lekomanii";
import { getCmsPage } from "@/lib/cms/get-page";

/** Prerendered; publishing in the CMS revalidates it, the one-day window is a backstop. */
export const revalidate = 86400;

export function generateMetadata() {
  return intentMetadata("leczenie-lekomanii", defaults.path);
}

/** Copy from the CMS (`/admin/cms/leczenie-lekomanii`); see `IntentView`. */
export default async function LeczenieLekomaniiPage() {
  return <IntentView page={await getCmsPage("leczenie-lekomanii")} defaults={defaults} />;
}
