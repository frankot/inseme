import { IntentView, intentMetadata } from "@/components/site/intent/intent-page";
import { leczenieHazarduDefaults as defaults } from "@/content/intent/leczenie-hazardu";
import { getCmsPage } from "@/lib/cms/get-page";

/** Prerendered; publishing in the CMS revalidates it, the one-day window is a backstop. */
export const revalidate = 86400;

export function generateMetadata() {
  return intentMetadata("leczenie-hazardu", defaults.path);
}

/** Copy from the CMS (`/admin/cms/leczenie-hazardu`); see `IntentView`. */
export default async function LeczenieHazarduPage() {
  return <IntentView page={await getCmsPage("leczenie-hazardu")} defaults={defaults} />;
}
