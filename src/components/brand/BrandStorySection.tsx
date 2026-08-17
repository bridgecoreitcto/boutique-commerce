import React from "react";
import Link from "next/link";
import { ArrowRight, Feather } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { ImageWrapper } from "@/components/common/ImageWrapper";

export function BrandStorySection({
  tenant,
  locale,
  translations,
}: {
  tenant: TenantConfig;
  locale: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const title = content["brandStory.title"] || "A Reverence for the Loom, A Legacy of Pure Grace";
  const description =
    content["brandStory.description"] ||
    `At ${tenant.branding.brandName}, each saree is born from an uncompromising devotion to authentic handloom traditions. From Kanjeevaram pure mulberry silk to exquisite Banarasi gold brocades, our pieces honor centuries of weaver artistry while embracing modern royal aesthetics.`;
  const highlight =
    content["brandStory.highlight"] || "Every drape tells a story of 180 hours of meticulous hand-weaving.";

  const storyImage =
    tenant.branding.brandStoryImage ||
    "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85";

  return (
    <Section variant="surface" padding="xl" className="border-y border-[var(--color-border)]">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Imagery Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border-gold)]/50 shadow-2xl">
              <ImageWrapper
                src={storyImage}
                alt={`${tenant.branding.brandName} Weaver Craftsmanship`}
                aspectRatio="editorial"
                className="w-full"
              />
            </div>
            {/* Decorative Gold Filigree Backplate */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[var(--color-border-gold)]/40 rounded-[var(--radius-lg)] -z-0 hidden sm:block" />

            {/* Floating Weave Metric Card */}
            <div className="absolute -bottom-6 left-6 z-20 bg-[var(--color-background)] p-4 sm:p-5 rounded-[var(--radius-md)] border border-[var(--color-border-gold)] shadow-xl max-w-xs">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-[var(--color-surface)] text-[var(--color-accent)]">
                  <Feather className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    Artisanal Heritage
                  </p>
                  <p className="text-[11px] text-[var(--color-text-secondary)]">
                    Hand-woven on authentic wooden pitlooms
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            <Badge variant="gold">
              {ui["sections.brandStory.badge"] || "Artisanal Legacy"}
            </Badge>

            <Heading as="h2" size="h1" className="text-[var(--color-primary)]">
              {title}
            </Heading>

            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed font-light">
              {description}
            </p>

            {/* Highlight Box */}
            <div className="p-4 sm:p-5 rounded-[var(--radius-sm)] border-l-3 border-[var(--color-accent)] bg-[var(--color-background)] shadow-xs">
              <p className="font-[family-name:var(--font-heading-family)] italic text-sm sm:text-base text-[var(--color-primary)]">
                &ldquo;{highlight}&rdquo;
              </p>
            </div>

            <div className="pt-2">
              <Link href={`/${locale}/about`}>
                <Button variant="outline" size="md" className="gap-2">
                  <span>{ui["common.learnMore"] || "Discover Our Heritage"}</span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
