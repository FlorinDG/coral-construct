import Link from "next/link";
import { BUSINESS, emailHref, phoneHref } from "@/content/business";
import { getMessages } from "@/content/messages";
import { otherLocale, routePath, type Locale, type PageKey } from "@/content/routes";
import { MailIcon, PhoneIcon } from "./Icons";
import { Logo } from "./Logo";
import { OpenStatus } from "./OpenStatus";

export function SiteHeader({
  locale,
  pageKey,
  isHome = false,
}: {
  locale: Locale;
  pageKey: PageKey;
  isHome?: boolean;
}) {
  const m = getMessages(locale);
  const homePath = routePath("home", locale);
  const contactHref = isHome ? "#contact" : routePath("contact", locale);
  const servicesHref = isHome ? "#services" : `${homePath}#services`;
  const processHref = isHome ? "#process" : `${homePath}#process`;
  const switchHref = routePath(pageKey, otherLocale(locale));

  const mail = emailHref();
  const tel = phoneHref();

  return (
    <header className="topbar">
      <Link href={homePath} className="brand" aria-label={BUSINESS.name}>
        <Logo className="brand-mark" />
        <span className="brand-name">{BUSINESS.name}</span>
      </Link>

      <nav className="topnav" aria-label={m.navAria}>
        <Link href={servicesHref}>{m.nav.services}</Link>
        <Link href={processHref}>{m.nav.process}</Link>
        <Link href={contactHref}>{m.nav.contact}</Link>
      </nav>

      {mail && BUSINESS.email && (
        <a className="topbar-mail" href={mail}>
          <MailIcon />
          <span>
            <small>{m.header.emailLabel}</small>
            {BUSINESS.email}
          </span>
        </a>
      )}

      {tel && BUSINESS.phone && (
        <a className="topbar-phone" href={tel} aria-label={BUSINESS.phone}>
          <PhoneIcon />
          <span>
            {(BUSINESS.openingHours || BUSINESS.hours) && (
              <small>
                <OpenStatus labels={m.openStatus} />
              </small>
            )}
            {BUSINESS.phone}
          </span>
        </a>
      )}

      <Link className="lang-switch" href={switchHref} hrefLang={otherLocale(locale) === "nl" ? "nl-BE" : "fr-BE"} aria-label={`${m.otherLocaleLabel} — ${m.otherLocaleAria}`}>
        {m.otherLocaleLabel}
      </Link>

      <Link className="btn btn-primary topbar-cta" href={contactHref}>
        {m.header.cta}
      </Link>
    </header>
  );
}
