import Link from "next/link";
import { BUSINESS, phoneHref, whatsappHref } from "@/content/business";
import { getMessages } from "@/content/messages";
import { routePath, type Locale } from "@/content/routes";
import { ChatIcon, PhoneIcon } from "./Icons";

export function MobileDock({ locale, isHome = false }: { locale: Locale; isHome?: boolean }) {
  const m = getMessages(locale);
  const tel = phoneHref();
  const wa = whatsappHref();
  const quoteHref = isHome ? "#contact" : routePath("contact", locale);

  return (
    <nav className="dock" aria-label={m.quickContactAria}>
      {tel && BUSINESS.phone && (
        <a href={tel}>
          <PhoneIcon />
          {m.dock.call}
        </a>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer">
          <ChatIcon />
          {m.dock.whatsapp}
        </a>
      )}
      <Link href={quoteHref} className="dock-primary">
        {m.dock.quote}
      </Link>
    </nav>
  );
}
