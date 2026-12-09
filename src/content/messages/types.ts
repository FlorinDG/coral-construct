import type { PageKey, ServiceKey } from "../routes";

export type SeoMeta = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServicePageContent = {
  seo: SeoMeta;
  eyebrow: string;
  h1: string;
  lead: string;
  /** Copy slots filled in SITE-SHAPE-1B. Empty strings/arrays are not rendered. */
  intro: string;
  highlightsTitle: string;
  highlights: string[];
  faqsTitle: string;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaLead: string;
};

export type Messages = {
  localeName: string;
  otherLocaleLabel: string;
  otherLocaleAria: string;
  skipToContact: string;
  navAria: string;
  quickContactAria: string;
  nav: {
    services: string;
    process: string;
    contact: string;
  };
  header: {
    emailLabel: string;
    cta: string;
  };
  dock: {
    call: string;
    whatsapp: string;
    quote: string;
  };
  contactLabels: {
    aria: string;
    callNow: string;
    phone: string;
    email: string;
    whatsapp: string;
    whatsappAction: string;
    address: string;
    serviceArea: string;
    hours: string;
    minimumJob: string;
    yearsLabel: string;
  };
  /** {hours}, {open}, {close} — filled from BUSINESS.replyWithinHours and BUSINESS.openingHours. */
  replyPromise: string;
  openStatus: {
    openUntil: string;
    closedOpens: string;
    closed: string;
    today: string;
    tomorrow: string;
    days: [string, string, string, string, string, string, string];
  };
  swatches: Record<"lagoon" | "moss" | "sage" | "linen" | "plum" | "ochre" | "coral", string>;
  home: {
    seo: SeoMeta;
    hero: {
      eyebrow: string;
      title: [string, string];
      lead: string;
      quickStartLabel: string;
    };
    services: {
      eyebrow: string;
      title: string;
      cta: string;
      ctaAriaPrefix: string;
      moreInfo: string;
      items: Array<{
        key: string;
        routeKey: ServiceKey;
        title: string;
        tagline: string;
        text: string;
        image: string | null;
        imageAlt: string;
      }>;
    };
    proof: {
      eyebrow: string;
      title: string;
      points: string[];
      beforeAfter: {
        before: string | null;
        after: string | null;
        beforeAlt: string;
        afterAlt: string;
        beforeTag: string;
        afterTag: string;
        compareAria: string;
        caption: string;
      };
    };
    process: {
      eyebrow: string;
      title: string;
      steps: Array<{ title: string; text: string }>;
    };
    contact: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    inlineCta: {
      quote: string;
    };
  };
  services: Record<ServiceKey, ServicePageContent>;
  contactPage: {
    seo: SeoMeta;
    eyebrow: string;
    h1: string;
    lead: string;
  };
  privacyPage: {
    seo: SeoMeta;
    eyebrow: string;
    h1: string;
    lead: string;
    sections: Array<{ title: string; paragraphs: string[] }>;
    labels: {
      controller: string;
      legalEntity: string;
      kbo: string;
      vat: string;
      address: string;
      email: string;
    };
  };
  footer: {
    kboLabel: string;
    vatLabel: string;
    privacy: string;
    servicesTitle: string;
    serviceLinks: Array<{ key: PageKey; label: string }>;
  };
  notFound: {
    title: string;
    description: string;
    heading: string;
    body: string;
    homeCta: string;
    frCta: string;
  };
  form: {
    progressAria: string;
    back: string;
    next: string;
    send: string;
    sending: string;
    optional: string;
    sendError: string;
    doneTitle: string;
    doneLead: string;
    summaryTitle: string;
    summaryEmpty: string;
    summaryChangePrefix: string;
    errors: {
      required: string;
      requiredConsent: string;
      invalidEmail: string;
      invalidPhone: string;
      minChoices: string;
      unknownOption: string;
    };
    projectTypes: Array<{ value: string; label: string; hint: string }>;
    sizeOptions: Array<{ value: string; label: string }>;
    steps: {
      project: { title: string; label: string };
      scopePaint: {
        title: string;
        whereLabel: string;
        whereShort: string;
        whereOptions: Array<{ value: string; label: string }>;
        surfacesLabel: string;
        surfacesShort: string;
        surfacesOptions: Array<{ value: string; label: string }>;
        sizeLabel: string;
        sizeShort: string;
      };
      scopePlastering: {
        title: string;
        jobLabel: string;
        jobShort: string;
        jobOptions: Array<{ value: string; label: string }>;
        sizeLabel: string;
        sizeShort: string;
      };
      scopeWallpaper: {
        title: string;
        roomsLabel: string;
        roomsShort: string;
        roomsOptions: Array<{ value: string; label: string }>;
        supplyLabel: string;
        supplyShort: string;
        supplyOptions: Array<{ value: string; label: string }>;
      };
      scopeCustom: {
        title: string;
        label: string;
        short: string;
        placeholder: string;
      };
      colours: {
        title: string;
        label: string;
        options: Array<{ value: string; label: string }>;
      };
      timing: {
        title: string;
        label: string;
        options: Array<{ value: string; label: string }>;
      };
      budget: {
        title: string;
        label: string;
        options: Array<{ value: string; label: string }>;
      };
      contact: {
        title: string;
        requireOneOf: string;
        nameLabel: string;
        namePlaceholder: string;
        phoneLabel: string;
        phonePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        postcodeLabel: string;
        postcodeShort: string;
        postcodePlaceholder: string;
      };
      finish: {
        title: string;
        callTimeLabel: string;
        callTimeOptions: Array<{ value: string; label: string }>;
        messageLabel: string;
        messageShort: string;
        messagePlaceholder: string;
        consentLabel: string;
      };
    };
  };
};
