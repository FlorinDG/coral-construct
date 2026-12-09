import { ContactPageView } from "@/components/pages/ContactPageView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contact", "nl");

export default function ContactPage() {
  return <ContactPageView locale="nl" />;
}
