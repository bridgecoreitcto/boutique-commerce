import React from "react";
import { LotusIcon } from "@/components/common/LotusIcon";
import { LoomIcon } from "@/components/common/LoomIcon";
import { QualityRosetteIcon } from "@/components/common/QualityRosetteIcon";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";

export function BrandValuesSection({
  tenant,
  translations,
}: {
  tenant: TenantConfig;
  locale?: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const sectionTitle = content["values.title"] || `The ${tenant.branding.brandName} Pillars`;

  const values = [
    {
      icon: LotusIcon,
      title: content["values.handloom.title"] || "Exclusive Handloom Sarees",
      description:
        content["values.handloom.description"] ||
        "Individually hand-crafted by master weavers on generational wooden pitlooms, preserving authentic weaving heritage.",
    },
    {
      icon: LoomIcon,
      title: content["values.weaves.title"] || "Traditional Weaves",
      description:
        content["values.weaves.description"] ||
        "Centuries-old Kanjeevaram Korvai, Banarasi Kadwa, and Paithani techniques woven with genuine zari threads.",
    },
    {
      icon: QualityRosetteIcon,
      title: content["values.quality.title"] || "Premium Quality",
      description:
        content["values.quality.description"] ||
        "100% pure certified mulberry silk and heirloom-grade craftsmanship backed by rigorous quality appraisal.",
    },
  ];

  return (
    <Section variant="default" padding="xl">
      <Container size="xl">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 sm:mb-16">
          <Badge variant="gold">
            {ui["sections.values.badge"] || "Pillars of Craft"}
          </Badge>
          <Heading as="h2" size="h1" className="text-[var(--color-primary)]">
            {sectionTitle}
          </Heading>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                variant="gold"
                className="p-8 sm:p-10 text-center space-y-5 group bg-[var(--color-surface)]/30 hover:bg-[var(--color-surface-card)] transition-all duration-300 relative border border-[var(--color-border-gold)]/40 hover:border-[var(--color-border-gold)]"
              >
                {/* Subtle ornamental corner accent */}
                <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[var(--color-accent)]/50 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[var(--color-accent)]/50 pointer-events-none" />

                <div className="mx-auto w-16 h-16 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-gold)]/60 flex items-center justify-center text-[var(--color-accent)] group-hover:scale-105 transition-transform duration-300 shadow-xs">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-[family-name:var(--font-heading-family)] text-xl sm:text-2xl font-medium text-[var(--color-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed font-light">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
