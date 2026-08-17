import React from "react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { I18nService } from "@/i18n/i18n.service";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { StoreExperienceSection } from "@/components/store/StoreExperienceSection";
import { ContactCtaSection } from "@/components/contact/ContactCtaSection";

export async function generateMetadata() {
  return {
    title: "Visit Our Flagship Boutique",
    description: "Experience the sanctuary of pure silk in person. Book a private salon styling session at our flagship store.",
  };
}

export default async function VisitUsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tenant = await resolveTenant();
  const translations = await I18nService.getFullTranslations(
    tenant.id,
    locale,
    tenant.defaultLanguage
  );

  return (
    <div className="w-full">
      {/* Editorial Header */}
      <Section variant="surface" padding="lg" className="border-b border-[var(--color-border)] text-center">
        <Container size="md" className="space-y-4">
          <Badge variant="gold">Private Sanctuary</Badge>
          <Heading as="h1" size="display" className="text-[var(--color-primary)]">
            Visit Our Flagship Store
          </Heading>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-light max-w-xl mx-auto leading-relaxed">
            Immerse your senses in hand-woven silk, authentic gold brocades, and private salon appointments.
          </p>
        </Container>
      </Section>

      {/* Main Store Section */}
      <StoreExperienceSection tenant={tenant} locale={locale} translations={translations} />

      {/* Concierge CTA */}
      <ContactCtaSection tenant={tenant} locale={locale} translations={translations} />
    </div>
  );
}
