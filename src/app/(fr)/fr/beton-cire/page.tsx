import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("microcement", "fr");

export default function FrBetonCirePage() {
  return <ServicePageView locale="fr" serviceKey="microcement" />;
}
