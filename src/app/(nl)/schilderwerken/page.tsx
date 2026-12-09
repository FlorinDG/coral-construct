import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("painting", "nl");

export default function SchilderwerkenPage() {
  return <ServicePageView locale="nl" serviceKey="painting" />;
}
