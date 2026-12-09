import { OnePager } from "@/components/OnePager";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("home", "fr");

export default function FrHomePage() {
  return <OnePager locale="fr" />;
}
