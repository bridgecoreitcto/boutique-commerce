import React from "react";
import { MessageCircle } from "lucide-react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { I18nService } from "@/i18n/i18n.service";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { ImageWrapper } from "@/components/common/ImageWrapper";
import { ContactCtaSection } from "@/components/contact/ContactCtaSection";

export async function generateMetadata() {
  return {
    title: "Artisanal Silk & Handloom Collections",
    description: "Explore our signature Kanjeevaram bridal silks, Banarasi brocades, Paithani masterworks, and custom trousseau drapes.",
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tenant = await resolveTenant();
  const translations = await I18nService.getFullTranslations(
    tenant.id,
    locale,
    tenant.defaultLanguage
  );
  const { ui } = translations;

  const collections = [
    {
      title: "Royal Crimson Kanjeevaram",
      category: "Bridal Heirloom",
      description: "Authentic Korvai pure mulberry silk woven with heavy 2g real gold zari borders and floral temple motifs.",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Banarasi Kadwa Gold Brocade",
      category: "Varanasi Heritage",
      description: "Hand-engraved Jangla floral vines with fine silver-gilt resham embroidery on dark midnight burgundy silk.",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Emerald Paithani Peacock Weave",
      category: "Maharashtra Royal",
      description: "Traditional Asawali flowering vines with an opulent hand-interlocked pure gold tissue pallu and peacock medallions.",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Pastel Ivory Tissue Organza",
      category: "Haute Couture",
      description: "Ethereal translucent tissue embellished with micro-pearls, cut-dana beads, and hand-stitched zardozi borders.",
      image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Dharmavaram Temple Gold Silk",
      category: "South Indian Classic",
      description: "Contrast double-warp border featuring intricate gopuram motifs and heavy gold buttis across the body.",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Chanderi Gold Jaal Saree",
      category: "Royal Gwalior Edit",
      description: "Lightweight silk-cotton blend with gossamer gold zari jaal work, perfect for regal summer festivities.",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <Section variant="surface" padding="lg" className="border-b border-[var(--color-border)] text-center">
        <Container size="md" className="space-y-4">
          <Badge variant="gold">Atelier Lookbook</Badge>
          <Heading as="h1" size="display" className="text-[var(--color-primary)]">
            Curated Masterpieces
          </Heading>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-light max-w-xl mx-auto leading-relaxed">
            Each creation is an exclusive one-of-a-kind drape, available for private viewing and reservation at our boutique.
          </p>
        </Container>
      </Section>

      {/* Product / Collection Grid */}
      <Section variant="default" padding="xl">
        <Container size="xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((item, idx) => {
              const msg = `Hello ${tenant.branding.brandName}, I would like to inquire about the "${item.title}" from your collection lookbook.`;
              const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(msg)}`;

              return (
                <Card key={idx} variant="gold" className="group flex flex-col justify-between overflow-hidden">
                  <div>
                    <ImageWrapper
                      src={item.image}
                      alt={item.title}
                      aspectRatio="editorial"
                      className="w-full"
                    />
                    <div className="p-6 space-y-2.5 text-left">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        {item.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-heading-family)] text-xl font-medium text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full block"
                    >
                      <Button variant="gold" size="sm" className="w-full gap-2 text-xs">
                        <MessageCircle className="h-4 w-4" />
                        <span>{ui["common.inquireNow"] || "Inquire on WhatsApp"}</span>
                      </Button>
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Concierge CTA */}
      <ContactCtaSection tenant={tenant} locale={locale} translations={translations} />
    </div>
  );
}
