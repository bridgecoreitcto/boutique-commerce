import React from "react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";

export type SectionType =
  | "hero"
  | "introLegacy"
  | "collectionsGrid"
  | "trustBar"
  | "shopByFabric"
  | "bestSellers"
  | "videoShopping"
  | "brandStory"
  | "values"
  | "reviews"
  | "trustRibbon"
  | "collection"
  | "store"
  | "instagram"
  | "contactCta";

export interface TemplateSectionConfig {
  id: string;
  type: SectionType;
  name: string;
  enabled: boolean;
  order: number;
}

export interface TemplateProps {
  tenant: TenantConfig;
  locale: string;
  translations: {
    ui: TranslationDictionary;
    content: Record<string, string>;
  };
  sections?: TemplateSectionConfig[];
}

export interface TemplateDefinition {
  id: string;
  name: string;
  description: string;
  defaultSections: TemplateSectionConfig[];
  Component: React.ComponentType<TemplateProps>;
}
