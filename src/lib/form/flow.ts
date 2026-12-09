import { replyPromiseText } from "@/content/business";
import { getMessages } from "@/content/messages";
import type { Locale } from "@/content/routes";
import type { Step } from "./types";

export function getFlow(locale: Locale = "nl"): Step[] {
  const m = getMessages(locale).form;
  const s = m.steps;

  return [
    {
      id: "project",
      title: s.project.title,
      questions: [{ id: "project", kind: "choice", label: s.project.label, required: true, options: m.projectTypes }],
    },
    {
      id: "scope-paint",
      title: s.scopePaint.title,
      when: { q: "project", eq: "paint" },
      questions: [
        {
          id: "paintWhere",
          kind: "choice",
          label: s.scopePaint.whereLabel,
          short: s.scopePaint.whereShort,
          required: true,
          options: s.scopePaint.whereOptions,
        },
        {
          id: "paintSurfaces",
          kind: "multi",
          label: s.scopePaint.surfacesLabel,
          short: s.scopePaint.surfacesShort,
          required: true,
          min: 1,
          when: { q: "paintWhere", in: ["interior", "both"] },
          options: s.scopePaint.surfacesOptions,
        },
        { id: "paintSize", kind: "choice", label: s.scopePaint.sizeLabel, short: s.scopePaint.sizeShort, options: m.sizeOptions },
      ],
    },
    {
      id: "scope-plastering",
      title: s.scopePlastering.title,
      when: { q: "project", eq: "plastering" },
      questions: [
        {
          id: "plasterJob",
          kind: "choice",
          label: s.scopePlastering.jobLabel,
          short: s.scopePlastering.jobShort,
          required: true,
          options: s.scopePlastering.jobOptions,
        },
        { id: "plasterSize", kind: "choice", label: s.scopePlastering.sizeLabel, short: s.scopePlastering.sizeShort, options: m.sizeOptions },
      ],
    },
    {
      id: "scope-wallpaper",
      title: s.scopeWallpaper.title,
      when: { q: "project", eq: "wallpaper" },
      questions: [
        {
          id: "wallpaperRooms",
          kind: "choice",
          label: s.scopeWallpaper.roomsLabel,
          short: s.scopeWallpaper.roomsShort,
          required: true,
          options: s.scopeWallpaper.roomsOptions,
        },
        {
          id: "wallpaperSupply",
          kind: "choice",
          label: s.scopeWallpaper.supplyLabel,
          short: s.scopeWallpaper.supplyShort,
          options: s.scopeWallpaper.supplyOptions,
        },
      ],
    },
    {
      id: "scope-custom",
      title: s.scopeCustom.title,
      when: { q: "project", eq: "custom" },
      questions: [
        {
          id: "customDescription",
          kind: "textarea",
          label: s.scopeCustom.label,
          short: s.scopeCustom.short,
          required: true,
          placeholder: s.scopeCustom.placeholder,
        },
      ],
    },
    {
      id: "colours",
      title: s.colours.title,
      questions: [
        {
          id: "colourChoice",
          kind: "choice",
          label: s.colours.label,
          options: s.colours.options,
        },
      ],
    },
    {
      id: "timing",
      title: s.timing.title,
      questions: [
        {
          id: "timeline",
          kind: "choice",
          label: s.timing.label,
          required: true,
          options: s.timing.options,
        },
      ],
    },
    {
      id: "budget",
      title: s.budget.title,
      when: { not: { q: "timeline", eq: "exploring" } },
      questions: [
        {
          id: "budget",
          kind: "choice",
          label: s.budget.label,
          options: s.budget.options,
        },
      ],
    },
    {
      id: "contact",
      title: s.contact.title,
      ...(replyPromiseText(getMessages(locale).replyPromise) ? { lead: replyPromiseText(getMessages(locale).replyPromise) } : {}),
      requireOneOf: { ids: ["phone", "email"], message: s.contact.requireOneOf },
      questions: [
        { id: "name", kind: "text", label: s.contact.nameLabel, required: true, autoComplete: "name", placeholder: s.contact.namePlaceholder },
        { id: "phone", kind: "tel", label: s.contact.phoneLabel, autoComplete: "tel", placeholder: s.contact.phonePlaceholder },
        { id: "email", kind: "email", label: s.contact.emailLabel, autoComplete: "email", placeholder: s.contact.emailPlaceholder },
        {
          id: "postcode",
          kind: "text",
          label: s.contact.postcodeLabel,
          short: s.contact.postcodeShort,
          autoComplete: "postal-code",
          placeholder: s.contact.postcodePlaceholder,
        },
      ],
    },
    {
      id: "finish",
      title: s.finish.title,
      questions: [
        {
          id: "callTime",
          kind: "choice",
          label: s.finish.callTimeLabel,
          when: { q: "phone", answered: true },
          options: s.finish.callTimeOptions,
        },
        {
          id: "message",
          kind: "textarea",
          label: s.finish.messageLabel,
          short: s.finish.messageShort,
          placeholder: s.finish.messagePlaceholder,
        },
        { id: "consent", kind: "consent", label: s.finish.consentLabel, required: true },
      ],
    },
  ];
}

/** Default flow used by server-side validation (/api/lead). */
export const FLOW: Step[] = getFlow("nl");
