import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("microcementBathroom", "nl");

export default function MicrocementBadkamerPage() {
  return <ServicePageView locale="nl" serviceKey="microcementBathroom" />;
}
