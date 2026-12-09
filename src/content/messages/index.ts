import type { Locale } from "../routes";
import { fr } from "./fr";
import { nl } from "./nl";
import type { Messages } from "./types";

const MESSAGES: Record<Locale, Messages> = { nl, fr };

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}

export type { FaqItem, Messages, SeoMeta, ServicePageContent } from "./types";
