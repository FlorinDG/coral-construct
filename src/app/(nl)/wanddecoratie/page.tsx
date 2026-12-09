import { ServicePageView } from "@/components/pages/ServicePageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("decoration", "nl");

export default function WanddecoratiePage() {
  return <ServicePageView locale="nl" serviceKey="decoration" />;
}
