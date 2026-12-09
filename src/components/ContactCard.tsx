import { BUSINESS, emailHref, formatAddress, hasAddress, phoneHref, whatsappHref } from "@/content/business";
import { getMessages } from "@/content/messages";
import type { Locale } from "@/content/routes";
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { OpenStatus } from "./OpenStatus";

export function ContactCard({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const tel = phoneHref();
  const mail = emailHref();
  const wa = whatsappHref();
  const addr = hasAddress() ? formatAddress() : "";

  const hasAny = Boolean(
    (tel && BUSINESS.phone) ||
      (mail && BUSINESS.email) ||
      wa ||
      addr ||
      BUSINESS.serviceArea ||
      BUSINESS.hours ||
      BUSINESS.openingHours ||
      BUSINESS.minimumJob,
  );

  if (!hasAny) return null;

  return (
    <aside className="card contact-card" aria-label={m.contactLabels.aria}>
      {tel && BUSINESS.phone && (
        <a className="contact-line contact-phone" href={tel}>
          <PhoneIcon />
          <span>
            <small>{m.contactLabels.phone}</small>
            {BUSINESS.phone}
          </span>
        </a>
      )}

      {mail && BUSINESS.email && (
        <a className="contact-line" href={mail}>
          <MailIcon />
          <span>
            <small>{m.contactLabels.email}</small>
            {BUSINESS.email}
          </span>
        </a>
      )}

      {wa && (
        <a className="contact-line" href={wa} target="_blank" rel="noopener noreferrer">
          <ChatIcon />
          <span>
            <small>{m.contactLabels.whatsapp}</small>
            {m.contactLabels.whatsappAction}
          </span>
        </a>
      )}

      {addr && (
        <div className="contact-line">
          <PinIcon />
          <span>
            <small>{m.contactLabels.address}</small>
            {addr}
          </span>
        </div>
      )}

      {BUSINESS.serviceArea && (
        <div className="contact-line">
          <PinIcon />
          <span>
            <small>{m.contactLabels.serviceArea}</small>
            {BUSINESS.serviceArea}
          </span>
        </div>
      )}

      {BUSINESS.minimumJob && (
        <div className="contact-line">
          <span>
            <small>{m.contactLabels.minimumJob}</small>
            {BUSINESS.minimumJob}
          </span>
        </div>
      )}

      {(BUSINESS.openingHours || BUSINESS.hours) && (
        <p className="contact-hours">
          <OpenStatus labels={m.openStatus} />
          {BUSINESS.hours && BUSINESS.openingHours && <span>{BUSINESS.hours}</span>}
        </p>
      )}
    </aside>
  );
}
