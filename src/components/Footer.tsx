import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { getMessages } from "@/content/messages";
import { routePath, type Locale } from "@/content/routes";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);

  return (
    <footer className="footer">
      <div className="footer-brand">
        <Logo className="footer-mark" />
        <span>
          © {BUSINESS.copyrightYear} {BUSINESS.name}
        </span>
        {BUSINESS.legalEntity && <span>{BUSINESS.legalEntity}</span>}
        {BUSINESS.kbo && (
          <span>
            {m.footer.kboLabel}: {BUSINESS.kbo}
          </span>
        )}
        {BUSINESS.vat && (
          <span>
            {m.footer.vatLabel}: {BUSINESS.vat}
          </span>
        )}
      </div>

      <nav className="footer-links" aria-label={m.footer.servicesTitle}>
        {m.footer.serviceLinks.map((item) => (
          <Link key={item.key} href={routePath(item.key, locale)}>
            {item.label}
          </Link>
        ))}
        <Link href={routePath("privacy", locale)}>{m.footer.privacy}</Link>
      </nav>
    </footer>
  );
}
