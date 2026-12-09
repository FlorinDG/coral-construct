import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("stucco", "nl");

export default function StuccoVenezianoPage() {
  return <ServicePageView locale="nl" serviceKey="stucco" />;
}
