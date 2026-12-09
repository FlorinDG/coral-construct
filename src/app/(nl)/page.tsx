import { OnePager } from "@/components/OnePager";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("home", "nl");

export default function HomePage() {
  return <OnePager locale="nl" />;
}
