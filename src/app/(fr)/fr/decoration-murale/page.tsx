import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("decoration", "fr");

export default function FrDecorationMuralePage() {
  return <ServicePageView locale="fr" serviceKey="decoration" />;
}
