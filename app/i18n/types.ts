// Language vocabulary types for the Lviv International Food Store site.
// One canonical `Content` shape; every language provides a full object of it,
// so TypeScript flags any missing translation at build time.

export type Lang = "en" | "uk" | "ru";

// Order drives the header/footer switcher: EN, UA, RU.
export const LANGS: Lang[] = ["en", "uk", "ru"];

// Short labels for the header switcher.
export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  uk: "UA",
  ru: "RU",
};

// Full names, used in the footer switcher and aria-labels.
export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  uk: "Українська",
  ru: "Русский",
};

// ISO codes for the <html lang> attribute.
export const HTML_LANG: Record<Lang, string> = {
  en: "en",
  uk: "uk",
  ru: "ru",
};

// BCP-47 locales for Intl date/time formatting.
export const INTL_LOCALE: Record<Lang, string> = {
  en: "en-US",
  uk: "uk-UA",
  ru: "ru-RU",
};

export type NavLink = { name: string; href: string };

export type Stat = { value: string; label: string };

export type OfferItem = { name: string };

export type Category = {
  id: string;
  icon: "basket" | "meat" | "drink" | "sweet";
  name: string;
  tagline: string;
  body: string;
  items: OfferItem[];
};

export type Content = {
  meta: { title: string; description: string };

  nav: {
    skip: string;
    links: NavLink[];
    callLabel: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
    home: string;
  };

  // Live open/closed indicator.
  status: {
    open: string;
    closed: string;
    closingSoon: string;
    untilClose: string;
    opensAt: string;
    opensTomorrow: string;
    loading: string;
  };

  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaCall: string;
    ctaBrowse: string;
  };

  quick: {
    hoursLabel: string;
    addressLabel: string;
    phoneLabel: string;
    directions: string;
    callNow: string;
  };

  about: {
    eyebrow: string;
    title: string;
    body: string[];
    stats: Stat[];
  };

  categories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Category[];
  };

  // Single feature photo — the store only has one photo to show for now.
  feature: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    caption: string;
  };

  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reasons: { title: string; body: string }[];
  };

  visit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    directions: string;
    mapAlt: string;
  };

  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };

  cta: {
    title: string;
    body: string;
    call: string;
    directions: string;
  };

  footer: {
    tagline: string;
    exploreTitle: string;
    visitTitle: string;
    hoursTitle: string;
    langTitle: string;
    rights: string;
  };

  // Grouped opening hours, as displayed in the Visit section and footer.
  hoursDisplay: { days: string; hours: string }[];

  // Day names indexed 0 = Sunday, matching JS getDay().
  dayNames: string[];
};
