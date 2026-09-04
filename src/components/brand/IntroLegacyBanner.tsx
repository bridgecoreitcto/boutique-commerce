import React from "react";
import { Award, ShieldCheck, CheckCircle, Sparkles } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Container } from "@/components/common/Container";

export interface IntroLegacyBannerProps {
  tenant: TenantConfig;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}

export function IntroLegacyBanner({
  translations,
}: IntroLegacyBannerProps) {
  const { content, ui } = translations;

  const title =
    content["introLegacy.title"] ||
    content["brandStory.title"] ||
    "Pure Silk & Handloom Sarees Direct from Master Weavers";

  const description =
    content["introLegacy.description"] ||
    content["brandStory.description"] ||
    "Discover authentic handcrafted sarees woven with certified pure silk and real zari. Sourced directly from traditional handloom weavers across India with zero middlemen.";

  const slogan =
    content["introLegacy.slogan"] ||
    "~ Authentic Weaves • Fair Weaver Prices • Worldwide Delivery ~";

  return (
    <section className="w-full bg-white py-14 sm:py-20 border-b border-[#EFECE6] text-center">
      <Container size="xl">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Main Statement (SEO H2) */}
          <h2 className="font-[family-name:var(--font-heading-family)] text-3xl sm:text-4xl md:text-5xl text-[#111111] font-normal tracking-normal leading-tight max-w-4xl mx-auto">
            {title}
          </h2>

          {/* Subtext with gold highlight marker */}
          <p className="text-sm sm:text-base md:text-lg text-[#444444] font-normal leading-relaxed max-w-3xl mx-auto px-2">
            {description}
          </p>

          {/* Slogan */}
          <p className="font-serif italic text-xs sm:text-sm text-[#D4AF37] tracking-wider pt-1 font-semibold">
            {slogan}
          </p>

          {/* Trust of Generations Header & Badges */}
          <div className="pt-8 sm:pt-12 space-y-5">
            <h3 className="text-xs uppercase tracking-[0.25em] font-bold text-[#111111]">
              {ui["sections.values.badge"] || "Why Choose Swarna"}
            </h3>

            {/* 4 Certification Badges (Gold + White theme) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl lg:max-w-5xl mx-auto pt-2">
              {/* Silk Mark Badge */}
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-[var(--radius-md)] border-2 border-[#D4AF37]/30 bg-white space-y-3 hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 transition-all duration-300 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-[#FFF9EB] text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center font-bold">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <p className="text-[11px] sm:text-xs font-bold text-[#111111] uppercase tracking-wider">SILK MARK</p>
                  <p className="text-[10px] sm:text-[11px] text-[#666666] font-medium">100% Pure Silk</p>
                </div>
              </div>

              {/* Handloom Mark Badge */}
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-[var(--radius-md)] border-2 border-[#D4AF37]/30 bg-white space-y-3 hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 transition-all duration-300 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-[#FFF9EB] text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center font-bold">
                  <Award className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <p className="text-[11px] sm:text-xs font-bold text-[#111111] uppercase tracking-wider">HANDLOOM</p>
                  <p className="text-[10px] sm:text-[11px] text-[#666666] font-medium">Authentic Loom</p>
                </div>
              </div>

              {/* Direct Weaver Badge */}
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-[var(--radius-md)] border-2 border-[#D4AF37]/30 bg-white space-y-3 hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 transition-all duration-300 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-[#FFF9EB] text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center font-bold">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <p className="text-[11px] sm:text-xs font-bold text-[#111111] uppercase tracking-wider">DIRECT WEAVER</p>
                  <p className="text-[10px] sm:text-[11px] text-[#666666] font-medium">Fair Direct Price</p>
                </div>
              </div>

              {/* Worldwide Delivery Badge */}
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-[var(--radius-md)] border-2 border-[#D4AF37]/30 bg-white space-y-3 hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 transition-all duration-300 shadow-xs">
                <div className="w-12 h-12 rounded-full bg-[#FFF9EB] text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center font-bold">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <p className="text-[11px] sm:text-xs font-bold text-[#111111] uppercase tracking-wider">WORLDWIDE</p>
                  <p className="text-[10px] sm:text-[11px] text-[#666666] font-medium">Safe Fast Delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
