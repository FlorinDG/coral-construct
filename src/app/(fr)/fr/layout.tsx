import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS } from "@/content/business";
import { fontVars } from "@/lib/fonts";
import { localBusinessSchema } from "@/lib/schema";
import "../../globals.css";
import "@/styles/neu.css";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  robots: BUSINESS.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-BE" className={`antialiased ${fontVars}`}>
      <body>
        <JsonLd data={localBusinessSchema()} />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
