import { TemplateSectionConfig } from "../types";

export const LUXURY_EDITORIAL_SECTIONS: TemplateSectionConfig[] = [
  {
    id: "sec-hero",
    type: "hero",
    name: "Editorial Hero Banner",
    enabled: true,
    order: 1,
  },
  {
    id: "sec-story",
    type: "brandStory",
    name: "Brand Story & Heritage",
    enabled: true,
    order: 2,
  },
  {
    id: "sec-values",
    type: "values",
    name: "Artisanal Values & Pillars",
    enabled: true,
    order: 3,
  },
  {
    id: "sec-collection",
    type: "collection",
    name: "Signature Collection Preview",
    enabled: true,
    order: 4,
  },
  {
    id: "sec-store",
    type: "store",
    name: "Flagship Store Sanctuary",
    enabled: true,
    order: 5,
  },
  {
    id: "sec-instagram",
    type: "instagram",
    name: "Instagram Editorial Showcase",
    enabled: true,
    order: 6,
  },
  {
    id: "sec-contact-cta",
    type: "contactCta",
    name: "Private Concierge CTA",
    enabled: true,
    order: 7,
  },
];
