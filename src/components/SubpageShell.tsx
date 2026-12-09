import { getMessages } from "@/content/messages";
import type { Locale, PageKey } from "@/content/routes";
import { Footer } from "./Footer";
import { MobileDock } from "./MobileDock";
import { SiteHeader } from "./SiteHeader";

export function SubpageShell({
  locale,
  pageKey,
  className = "",
  children,
}: {
  locale: Locale;
  pageKey: PageKey;
  className?: string;
  children: React.ReactNode;
}) {
  const m = getMessages(locale);

  return (
    <div className={`site ${className}`} data-variant="neu">
      <a className="skip" href="#main-content">
        {m.skipToContact}
      </a>
      <SiteHeader locale={locale} pageKey={pageKey} />
      <main id="main-content" className="subpage-main">
        {children}
      </main>
      <div className="subpage-footer-wrap">
        <Footer locale={locale} />
      </div>
      <MobileDock locale={locale} />
    </div>
  );
}
