import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("microcementBathroom", "fr");

export default function FrBetonCireSalleDeBainPage() {
  return <ServicePageView locale="fr" serviceKey="microcementBathroom" />;
}
