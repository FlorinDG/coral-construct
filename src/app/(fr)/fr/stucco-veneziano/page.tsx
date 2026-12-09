import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("stucco", "fr");

export default function FrStuccoVenezianoPage() {
  return <ServicePageView locale="fr" serviceKey="stucco" />;
}
