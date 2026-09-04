import React from "react";
import { TemplateProps } from "../types";
import { LUXURY_EDITORIAL_SECTIONS } from "./sections";
import { EditorialHero } from "@/components/hero/EditorialHero";
import { IntroLegacyBanner } from "@/components/brand/IntroLegacyBanner";
import { HeritageCollectionsGrid } from "@/components/collection/HeritageCollectionsGrid";
import { CustomerReviewsSection } from "@/components/brand/CustomerReviewsSection";
import { TrustLogosRibbon } from "@/components/brand/TrustLogosRibbon";
import { BrandStorySection } from "@/components/brand/BrandStorySection";
import { BrandValuesSection } from "@/components/brand/BrandValuesSection";
import { CollectionPreviewSection } from "@/components/collection/CollectionPreviewSection";
import { StoreExperienceSection } from "@/components/store/StoreExperienceSection";
import { InstagramShowcaseSection } from "@/components/brand/InstagramShowcaseSection";
import { ContactCtaSection } from "@/components/contact/ContactCtaSection";

export function LuxuryEditorialHome({
  tenant,
  locale,
  translations,
  sections = LUXURY_EDITORIAL_SECTIONS,
}: TemplateProps) {
  // Sort enabled sections by order
  const activeSections = [...sections]
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="w-full flex flex-col bg-white">
      {activeSections.map((sec) => {
        switch (sec.type) {
          case "hero":
            return (
              <EditorialHero
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "introLegacy":
            return (
              <IntroLegacyBanner
                key={sec.id}
                tenant={tenant}
                translations={translations}
              />
            );
          case "collectionsGrid":
            return (
              <HeritageCollectionsGrid
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "reviews":
            return (
              <CustomerReviewsSection
                key={sec.id}
                tenant={tenant}
                translations={translations}
              />
            );
          case "trustRibbon":
            return <TrustLogosRibbon key={sec.id} />;
          case "brandStory":
            return (
              <BrandStorySection
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "values":
            return (
              <BrandValuesSection
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "collection":
            return (
              <CollectionPreviewSection
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "store":
            return (
              <StoreExperienceSection
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "instagram":
            return (
              <InstagramShowcaseSection
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          case "contactCta":
            return (
              <ContactCtaSection
                key={sec.id}
                tenant={tenant}
                locale={locale}
                translations={translations}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
