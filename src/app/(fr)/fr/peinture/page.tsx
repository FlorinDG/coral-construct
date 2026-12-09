import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("painting", "fr");

export default function FrPeinturePage() {
  return <ServicePageView locale="fr" serviceKey="painting" />;
}
