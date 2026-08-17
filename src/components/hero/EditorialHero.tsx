import React from "react";
import Link from "next/link";
import { MapPin, Sparkles } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { SwarnaLotusEmblem } from "@/components/common/SwarnaLotusEmblem";

export interface EditorialHeroProps {
  tenant: TenantConfig;
  locale: string;
  translations: {
    ui: TranslationDictionary;
    content: Record<string, string>;
  };
}

export function EditorialHero({
  tenant,
  locale,
  translations,
}: {
  tenant: TenantConfig;
  locale: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const eyebrow = content["hero.eyebrow"] || `${tenant.branding.brandName} • Haute Couture Handloom`;
  const heroTitle = content["hero.title"] || "The Royal Symphony of Indian Silk & Handloom Couture";
  const heroSubtitle =
    content["hero.subtitle"] ||
    "Handcrafted masterworks woven by master artisans with authentic gold zari, celebrating heritage and timeless elegance for generations.";
  const ctaPrimary = content["hero.ctaPrimary"] || ui["nav.collection"] || "Explore Bridal Collection";
  const ctaSecondary = content["hero.ctaSecondary"] || ui["nav.visitUs"] || "Private Boutique Visit";

  const heroImage =
    tenant.branding.editorialHeroImage ||
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85";

  return (
    <section className="relative min-h-[88vh] lg:min-h-[94vh] flex items-center justify-center overflow-hidden bg-[var(--color-secondary)]">
      {/* Background Image with Dark Vignette & Gold Tint */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transform transition-transform duration-1000 ease-out"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-[var(--color-secondary)]/70 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      </div>

      {/* Decorative Gold Border Frame */}
      <div className="absolute inset-3 sm:inset-6 md:inset-8 border border-[var(--color-border-gold)]/25 pointer-events-none rounded-[var(--radius-sm)]" />
      <div className="absolute inset-4 sm:inset-7 md:inset-9 border border-[var(--color-border-gold)]/10 pointer-events-none rounded-[var(--radius-sm)]" />

      <Container size="lg" className="relative z-10 py-16 sm:py-24 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in zoom-in-95 duration-700">
          {/* Artisanal Royal Poster Lotus Crest & Eyebrow Badge */}
          <div className="flex flex-col items-center gap-3">
            <div className="text-[var(--color-accent)] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] filter">
              <SwarnaLotusEmblem size={84} />
            </div>
            <Badge
              variant="gold"
              className="bg-black/50 backdrop-blur-md border-[var(--color-border-gold)]/70 text-[var(--color-accent)] px-4 py-1.5 shadow-lg tracking-[0.25em]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{eyebrow}</span>
            </Badge>
          </div>

          {/* Editorial Title */}
          <Heading
            as="h1"
            size="display"
            className="text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)] tracking-wide font-normal max-w-3xl mx-auto text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]"
          >
            {heroTitle}
          </Heading>

          {/* Subtitle */}
          <p className="text-xs sm:text-base md:text-lg text-white/85 max-w-2xl mx-auto font-light leading-relaxed tracking-wide px-2">
            {heroSubtitle}
          </p>

          {/* Call to Actions */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 px-4">
            <Link href={`/${locale}/collection`} className="w-full sm:w-auto">
              <Button variant="gold" size="lg" className="w-full sm:w-auto min-w-[220px]">
                {ctaPrimary}
              </Button>
            </Link>

            <Link href={`/${locale}/visit-us`} className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-w-[200px] border-white/50 text-white hover:bg-white/10 hover:border-white"
              >
                <MapPin className="h-4 w-4 mr-2 text-[var(--color-accent)]" />
                {ctaSecondary}
              </Button>
            </Link>
          </div>

          {/* Micro Trust Indicators */}
          <div className="pt-8 sm:pt-12 grid grid-cols-3 gap-2 sm:gap-6 max-w-xl mx-auto border-t border-white/20 text-center text-white/80">
            <div className="space-y-0.5">
              <p className="text-base sm:text-xl font-[family-name:var(--font-heading-family)] text-[var(--color-accent)] font-medium">100%</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-widest text-white/70">Pure Silk Mark</p>
            </div>
            <div className="space-y-0.5 border-x border-white/15">
              <p className="text-base sm:text-xl font-[family-name:var(--font-heading-family)] text-[var(--color-accent)] font-medium">180+ Hrs</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-widest text-white/70">Hand-Woven</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-base sm:text-xl font-[family-name:var(--font-heading-family)] text-[var(--color-accent)] font-medium">Heirloom</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-widest text-white/70">Real Gold Zari</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
