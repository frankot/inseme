import { IntentView, intentMetadata } from "@/components/site/intent/intent-page";
import { terapiaUzaleznienWarszawaDefaults as defaults } from "@/content/intent/terapia-uzaleznien-warszawa";
import { getCmsPage } from "@/lib/cms/get-page";

export const revalidate = 86400;

export function generateMetadata() {
  return intentMetadata("terapia-uzaleznien-warszawa", defaults.path);
}

export default async function TerapiaUzaleznienWarszawaPage() {
  return <IntentView page={await getCmsPage("terapia-uzaleznien-warszawa")} defaults={defaults} />;
}
