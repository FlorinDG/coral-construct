import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("wallpaper", "nl");

export default function BehangPlaatsenPage() {
  return <ServicePageView locale="nl" serviceKey="wallpaper" />;
}
