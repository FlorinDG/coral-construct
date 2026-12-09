import { ContactPageView } from "@/components/pages/ContactPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contact", "fr");

export default function FrContactPage() {
  return <ContactPageView locale="fr" />;
}
