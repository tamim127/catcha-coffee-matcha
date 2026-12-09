/** The shape of each CMS collection, as the pages read it. */

export interface Section {
  sectionKey: string;
  sectionName?: string;
  eyebrow?: string;
  /** `*script*`, `_italic_`, and a new line is a line break. */
  heading?: string;
  body?: string;
  aside?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  ctaLabel2?: string;
  ctaUrl2?: string;
  image?: string;
  imageAlt?: string;
  image2?: string;
  image2Alt?: string;
  seoTitle?: string;
  seoDescription?: string;
  order?: number;
}

export interface SiteSettings {
  brandName?: string;
  descriptor?: string;
  phone?: string | null;
  email?: string | null;
  location?: string | null;
  instagramUrl?: string;
  instagramHandle?: string;
  logo?: string;
  footerNote?: string;
}

export interface Drink {
  label?: string;
  name?: string;
  description?: string;
  category?: string;
  tone?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  seasonal?: boolean;
  order?: number;
}

export interface MenuCollection {
  category?: string;
  kicker?: string;
  titleTop?: string;
  titleBottom?: string;
  text?: string;
  tone?: string;
  image?: string;
  order?: number;
}

export interface EventType {
  label?: string;
  icon?: string;
  scope?: string;
  order?: number;
}

export interface Feature {
  group?: string;
  icon?: string;
  title?: string;
  text?: string;
  order?: number;
}

export interface Faq {
  question?: string;
  answer?: string;
  order?: number;
}

export interface Moment {
  image?: string;
  imageAlt?: string;
  order?: number;
}

export interface GalleryPhoto {
  group?: string;
  image?: string;
  imageAlt?: string;
  shape?: string;
  tilt?: number;
  order?: number;
}

export interface Occasion {
  title?: string;
  text?: string;
  icon?: string;
  image?: string;
  link?: string;
  order?: number;
}

export interface SiteContent {
  settings: SiteSettings;
  home: Section[];
  about: Section[];
  menu: Section[];
  contact: Section[];
  drinks: Drink[];
  menuCollections: MenuCollection[];
  eventTypes: EventType[];
  features: Feature[];
  faqs: Faq[];
  moments: Moment[];
  gallery: GalleryPhoto[];
  occasions: Occasion[];
}
