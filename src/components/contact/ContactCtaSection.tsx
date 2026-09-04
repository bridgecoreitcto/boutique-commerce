import React from "react";
import Link from "next/link";
import { MessageCircle, Sparkles, ArrowRight } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";

export function ContactCtaSection({
  tenant,
  locale = "en",
  translations,
}: {
  tenant: TenantConfig;
  locale?: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const title = content["contactCta.title"] || "Need Help Choosing Your Saree?";
  const description =
    content["contactCta.description"] ||
    "Chat with our saree experts directly on WhatsApp for 1-on-1 video calls, custom colors, and worldwide doorstep delivery.";

  const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    tenant.contact.whatsappMessage || "Hello Swarna, I need help choosing a saree."
  )}`;

  return (
    <Section variant="default" padding="xl" className="bg-[#FCFBF7] border-t border-[#EFECE6] relative overflow-hidden text-center">
      {/* Decorative Gold Filigree Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

      <Container size="md" className="relative z-10 space-y-6 sm:space-y-8 py-4 sm:py-8">
        <div className="flex justify-center">
          <Badge
            variant="gold"
            className="bg-white text-[#8C6D23] border-2 border-[#D4AF37] px-4 py-1.5 shadow-[0_2px_12px_rgba(212,175,55,0.2)] tracking-[0.2em] font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1 text-[#D4AF37]" />
            <span>{ui["sections.contactCta.badge"] || "We Are Here to Help"}</span>
          </Badge>
        </div>

        <Heading
          as="h2"
          size="display"
          className="text-[#111111] font-normal max-w-2xl mx-auto text-3xl sm:text-5xl md:text-5xl"
        >
          {title}
        </Heading>

        <p className="text-xs sm:text-base text-[#444444] max-w-xl mx-auto font-normal leading-relaxed px-2">
          {description}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <button
              type="button"
              className="w-full sm:w-auto min-w-[240px] px-8 py-4 rounded-[var(--radius-md)] bg-gradient-to-r from-[#D4AF37] via-[#F3D98A] to-[#C59B27] text-[#111111] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_28px_rgba(212,175,55,0.5)] hover:scale-[1.02] transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer border border-[#E8C55E]"
            >
              <MessageCircle className="h-5 w-5 text-[#111111]" />
              <span>{ui["common.inquireNow"] || "Chat on WhatsApp"}</span>
            </button>
          </a>

          <Link href={`/${locale}/collection`} className="w-full sm:w-auto">
            <button
              type="button"
              className="w-full sm:w-auto min-w-[200px] px-8 py-4 rounded-[var(--radius-md)] bg-white text-[#111111] font-bold text-xs sm:text-sm uppercase tracking-wider border-2 border-[#D4AF37] shadow-sm hover:bg-[#FDFBF7] hover:border-[#B88B2A] hover:shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:scale-[1.02] transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{ui["common.viewAll"] || "View All Sarees"}</span>
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
            </button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
