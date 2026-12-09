"use client";

import { useEffect, useState } from "react";
import { BUSINESS, type OpeningHours } from "@/content/business";
import type { Messages } from "@/content/messages/types";

type Status = { open: boolean; text: string };

/** Open / closed right now, by the office's own clock (not the visitor's). */
export function openStatus(now: Date, labels: Messages["openStatus"], h: OpeningHours | null = BUSINESS.openingHours): Status | null {
  if (!h || h.days.length === 0 || !h.open || !h.close) return null;

  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: h.timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(parts.weekday) + 1;
  const time = `${parts.hour}:${parts.minute}`;

  if (h.days.includes(day) && time >= h.open && time < h.close) {
    return { open: true, text: labels.openUntil.replace("{time}", h.close) };
  }

  for (let i = 0; i < 7; i++) {
    const d = ((day - 1 + i) % 7) + 1;
    if (!h.days.includes(d) || (i === 0 && time >= h.open)) continue;
    const when = i === 0 ? labels.today : i === 1 ? labels.tomorrow : labels.days[d - 1];
    return {
      open: false,
      text: labels.closedOpens.replace("{when}", when).replace("{time}", h.open),
    };
  }
  return { open: false, text: labels.closed };
}

/** Rendered after mount only, so the server-rendered HTML never shows a stale status. */
export function OpenStatus({
  labels,
  className = "",
}: {
  labels: Messages["openStatus"];
  className?: string;
}) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const tick = () => setStatus(openStatus(new Date(), labels));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [labels]);

  if (!BUSINESS.openingHours) {
    return BUSINESS.hours ? <span className={`open-status ${className}`}>{BUSINESS.hours}</span> : null;
  }

  if (!status) {
    return BUSINESS.hours ? <span className={`open-status ${className}`}>{BUSINESS.hours}</span> : null;
  }

  return (
    <span className={`open-status ${className}`} data-open={status.open}>
      <span className="dot" aria-hidden /> {status.text}
    </span>
  );
}
