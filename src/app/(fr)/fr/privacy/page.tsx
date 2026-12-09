import { PrivacyPageView } from "@/components/pages/PrivacyPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy", "fr");

export default function FrPrivacyPage() {
  return <PrivacyPageView locale="fr" />;
}
