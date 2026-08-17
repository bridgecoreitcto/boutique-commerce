import React from "react";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { ImageWrapper } from "@/components/common/ImageWrapper";

export function CollectionPreviewSection({
  tenant,
  locale,
  translations,
}: {
  tenant: TenantConfig;
  locale: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const title = content["collection.title"] || "Signature Bridal & Festive Drapes";
  const subtitle =
    content["collection.subtitle"] ||
    "Curated heirloom creations available exclusively for viewing at our boutique atelier.";

  const curatedPieces = [
    {
      title: content["collection.piece1.title"] || "Pure Silk Sarees",
      category: content["collection.piece1.category"] || "Royal Kanjeevaram",
      weave: content["collection.piece1.weave"] || "Pure Mulberry Silk • Real Zari Korvai Border",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: content["collection.piece2.title"] || "Handloom Sarees",
      category: content["collection.piece2.category"] || "Varanasi Heritage",
      weave: content["collection.piece2.weave"] || "Jangla Floral Motifs • Pure Katan Silk",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: content["collection.piece3.title"] || "Festive Collection",
      category: content["collection.piece3.category"] || "Paithani Royal Weave",
      weave: content["collection.piece3.weave"] || "Asawali Border • Hand-interlocked Zari Pallu",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: content["collection.piece4.title"] || "Bridal Trousseau",
      category: content["collection.piece4.category"] || "Haute Couture",
      weave: content["collection.piece4.weave"] || "Handcrafted Zardozi • Heirloom Gold Tissue",
      image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <Section variant="surface" padding="xl" className="border-t border-[var(--color-border)]">
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <Badge variant="gold">
              {ui["sections.collection.badge"] || "Curated Masterpieces"}
            </Badge>
            <Heading as="h2" size="h1" className="text-[var(--color-primary)]">
              {title}
            </Heading>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] font-light leading-relaxed">
              {subtitle}
            </p>
          </div>

          <Link href={`/${locale}/collection`} className="shrink-0 self-start md:self-end">
            <Button variant="outline" size="md" className="gap-2">
              <span>{ui["common.viewAll"] || "View Full Lookbook"}</span>
              <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {curatedPieces.map((piece, index) => {
            const whatsappMsg = `Hello ${tenant.branding.brandName}, I am interested in viewing the "${piece.title}" (${piece.category}) from your collection.`;
            const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <Card
                key={index}
                variant="gold"
                className="group text-left flex flex-col justify-between bg-[var(--color-surface-card)] border border-[var(--color-border-gold)]/40 hover:border-[var(--color-border-gold)]"
              >
                <div>
                  <div className="overflow-hidden">
                    <ImageWrapper
                      src={piece.image}
                      alt={`${tenant.branding.brandName} - ${piece.title}`}
                      aspectRatio="portrait"
                      className="w-full"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] block">
                      {piece.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading-family)] text-lg sm:text-xl font-medium text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                      {piece.title}
                    </h3>
                    <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 font-light">
                      {piece.weave}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block"
                  >
                    <Button variant="outline" size="sm" className="w-full gap-2 border-[var(--color-border-gold)]/60 text-xs hover:bg-[var(--color-surface)]">
                      <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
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
  );
}
