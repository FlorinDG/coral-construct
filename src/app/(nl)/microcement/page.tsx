import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("microcement", "nl");

export default function MicrocementPage() {
  return <ServicePageView locale="nl" serviceKey="microcement" />;
}
