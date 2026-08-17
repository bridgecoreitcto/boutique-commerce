import React from "react";
import Link from "next/link";
import { MessageCircle, Sparkles, ArrowRight } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";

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

  const title = content["contactCta.title"] || "Discover the Timeless Beauty of Handloom";
  const description =
    content["contactCta.description"] ||
    "Connect with our senior bridal consultants directly on WhatsApp for custom weaves, private consultations, and worldwide boutique dispatch.";

  const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    tenant.contact.whatsappMessage || "Hello, I would like to schedule a private bridal styling consultation."
  )}`;

  return (
    <Section variant="primary" padding="xl" className="text-white relative overflow-hidden bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)]">
      {/* Decorative Gold Filigree Glow & Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[var(--color-accent)]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-4 sm:inset-8 border border-[var(--color-border-gold)]/20 rounded-[var(--radius-md)] pointer-events-none" />

      <Container size="md" className="relative z-10 text-center space-y-6 sm:space-y-8 py-4 sm:py-8">
        <div className="flex justify-center">
          <Badge
            variant="gold"
            className="bg-black/40 text-[var(--color-accent)] border-[var(--color-border-gold)]/80 backdrop-blur-md px-4 py-1.5 shadow-md tracking-[0.25em]"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1 text-[var(--color-accent)]" />
            <span>{ui["sections.contactCta.badge"] || "Personalized Styling"}</span>
          </Badge>
        </div>

        <Heading
          as="h2"
          size="display"
          className="text-white font-normal max-w-2xl mx-auto text-3xl sm:text-5xl md:text-6xl drop-shadow-md"
        >
          {title}
        </Heading>

        <p className="text-xs sm:text-base text-white/85 max-w-xl mx-auto font-light leading-relaxed px-2">
          {description}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button variant="gold" size="lg" className="w-full sm:w-auto min-w-[240px] gap-2 shadow-lg">
              <MessageCircle className="h-5 w-5" />
              <span>{ui["common.inquireNow"] || "Inquire on WhatsApp"}</span>
            </Button>
          </a>

          <Link href={`/${locale}/collection`} className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto min-w-[200px] border-white/50 text-white hover:bg-white/10 hover:border-white gap-2"
            >
              <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" />
              <span>{ui["common.viewAll"] || "Explore Collection"}</span>
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
