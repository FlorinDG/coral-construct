import { PrivacyPageView } from "@/components/pages/PrivacyPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy", "nl");

export default function PrivacyPage() {
  return <PrivacyPageView locale="nl" />;
}
