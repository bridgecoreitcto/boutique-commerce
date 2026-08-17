export type TenantStatus = "active" | "inactive" | "maintenance";

export interface TenantBranding {
  brandName: string;
  tagline?: string;
  logoUrl?: string;
  logoAlt?: string;
  faviconUrl?: string;
  editorialHeroImage?: string;
  brandStoryImage?: string;
}

export interface TenantContact {
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappMessage?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

export interface TenantLocation {
  storeName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsUrl?: string;
  googleMapsEmbedUrl?: string;
  openingHours: {
    weekdays: string;
    weekends: string;
  };
}

export interface TenantConfig {
  id: string;
  slug: string;
  name: string;
  domain: string;
  customDomain?: string;
  template: string; // e.g. "luxury-editorial"
  theme: string;    // e.g. "swarna-gold"
  defaultLanguage: string; // e.g. "en"
  enabledLanguages: string[]; // e.g. ["en", "hi", "te"]
  status: TenantStatus;
  branding: TenantBranding;
  contact: TenantContact;
  location: TenantLocation;
  createdAt?: string;
  updatedAt?: string;
}
