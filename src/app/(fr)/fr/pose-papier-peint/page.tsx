import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("wallpaper", "fr");

export default function FrPosePapierPeintPage() {
  return <ServicePageView locale="fr" serviceKey="wallpaper" />;
}
