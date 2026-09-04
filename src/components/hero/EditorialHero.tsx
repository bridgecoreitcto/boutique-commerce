import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";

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
}: EditorialHeroProps) {
  const { content, ui } = translations;

  const heroEyebrow =
    content["hero.eyebrow"] || "100% Silk Mark Certified • Direct from Master Weavers";
  const heroTitle =
    content["hero.title"] || "Pure Indian & Handloom Sarees";
  const heroSubtitle =
    content["hero.subtitle"] ||
    "Handcrafted Kanjeevaram, Gadwal, Pochampally, Uppada & bridal silk sarees at direct weaver prices. 100% pure silk with worldwide doorstep delivery.";
  const ctaText = content["hero.ctaPrimary"] || ui["common.viewAll"] || "Explore Saree Collections";

  // Authentic Indian Handloom / Zari Silk Imagery
  const heroImage =
    tenant.branding.editorialHeroImage ||
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=85";

  return (
    <section className="relative min-h-[70vh] sm:min-h-[78vh] flex items-center justify-center overflow-hidden bg-neutral-900">
      {/* Background Saree Photo with gentle dark overlay for high contrast */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-102"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <Container size="md" className="relative z-10 py-16 sm:py-24 text-center text-white">
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          {/* Eyebrow Trust Badge */}
          {heroEyebrow && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#D4AF37] text-[#F3D98A] text-[11px] sm:text-xs tracking-widest uppercase font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)] mx-auto">
              <span>{heroEyebrow}</span>
            </div>
          )}

          {/* Main Title (Gold + White Luxury) */}
          <Heading
            as="h1"
            size="display"
            className="text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.7)] font-serif font-normal text-3xl sm:text-5xl md:text-6xl tracking-wide leading-tight"
          >
            {heroTitle}
          </Heading>

          {/* Subtitle */}
          <p className="text-xs sm:text-base md:text-lg text-white/95 max-w-2xl mx-auto font-light leading-relaxed tracking-wide drop-shadow-md px-2">
            {heroSubtitle}
          </p>

          {/* Centered White + Gold Pill CTA Button */}
          <div className="pt-3 sm:pt-4 flex justify-center items-center gap-3">
            <Link href={`/${locale}/collection`}>
              <button
                type="button"
                className="px-8 py-4 rounded-full bg-white text-[#111111] hover:bg-[#FDFCFA] hover:shadow-[0_0_30px_rgba(212,175,55,0.55)] hover:border-[#D4AF37] hover:scale-105 transition-all duration-300 font-bold text-xs sm:text-sm tracking-wider uppercase shadow-2xl inline-flex items-center gap-2.5 cursor-pointer border-2 border-[#D4AF37]"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
