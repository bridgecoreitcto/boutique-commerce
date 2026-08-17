import React from "react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { I18nService } from "@/i18n/i18n.service";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { ImageWrapper } from "@/components/common/ImageWrapper";
import { Card } from "@/components/common/Card";
import { BrandValuesSection } from "@/components/brand/BrandValuesSection";
import { ContactCtaSection } from "@/components/contact/ContactCtaSection";

export async function generateMetadata() {
  return {
    title: "Our Heritage & Artisanal Guilds",
    description: "Discover the generations of weaver craftsmanship, authentic pitlooms, and real gold zari behind our couture drapes.",
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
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
          <Badge variant="gold">Generations of Mastery</Badge>
          <Heading as="h1" size="display" className="text-[var(--color-primary)]">
            The Heritage of {tenant.branding.brandName}
          </Heading>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-light max-w-xl mx-auto leading-relaxed">
            Honoring the sacred art of Indian handloom weaving with authentic mulberry silk and real zari craftsmanship.
          </p>
        </Container>
      </Section>

      {/* Weaver Guild Story */}
      <Section variant="default" padding="xl">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
                The Sacred Loom
              </span>
              <Heading as="h2" size="h1" className="text-[var(--color-primary)]">
                A Symphony of Threads Woven by Master Hands
              </Heading>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                Every saree in our atelier represents hundreds of hours of dedicated hand-weaving. We partner directly with generational weaver families in historic textile centers like Kanchipuram, Varanasi, Dharmavaram, and Paithan.
              </p>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                By bypassing industrial intermediaries, we ensure our master artisans receive fair remuneration while preserving ancient pitloom techniques that cannot be replicated by modern machines.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <Card variant="gold" className="p-4 bg-[var(--color-surface)]">
                  <p className="font-serif text-2xl text-[var(--color-accent)]">350+</p>
                  <p className="text-[11px] text-[var(--color-text-secondary)] uppercase tracking-wider font-semibold">Master Weavers</p>
                </Card>
                <Card variant="gold" className="p-4 bg-[var(--color-surface)]">
                  <p className="font-serif text-2xl text-[var(--color-accent)]">100%</p>
                  <p className="text-[11px] text-[var(--color-text-secondary)] uppercase tracking-wider font-semibold">Hand-Interlocked Zari</p>
                </Card>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border-gold)] shadow-2xl">
                <ImageWrapper
                  src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85"
                  alt="Generational handloom weaver at loom"
                  aspectRatio="editorial"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Brand Values Component */}
      <BrandValuesSection tenant={tenant} locale={locale} translations={translations} />

      {/* Contact Concierge CTA */}
      <ContactCtaSection tenant={tenant} locale={locale} translations={translations} />
    </div>
  );
}
