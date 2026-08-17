import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { ImageWrapper } from "@/components/common/ImageWrapper";

export function InstagramShowcaseSection({
  tenant,
  translations,
}: {
  tenant: TenantConfig;
  locale?: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const title = content["instagram.title"] || "Follow Our Atelier Journey";
  const subtitle =
    content["instagram.description"] ||
    "Daily glimpses of loom artistry, bride diaries, and exclusive boutique releases.";

  const instagramPosts = [
    {
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      caption: "Royal Wedding Edit • Pure Crimson Brocade",
    },
    {
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
      caption: "Gold Zari Masterpiece in the making at the loom",
    },
    {
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      caption: "Artisanal details • Hand-knotted tassels & pallu",
    },
    {
      image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=600&q=80",
      caption: "Private salon viewing at our Jubilee Hills boutique",
    },
  ];

  return (
    <Section variant="surface" padding="xl" className="border-t border-[var(--color-border)]">
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="gold">
              {ui["sections.instagram.badge"] || "Editorial Showcase"}
            </Badge>
            <Heading as="h2" size="h1" className="text-[var(--color-primary)]">
              {title}
            </Heading>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] font-light">
              {subtitle}
            </p>
          </div>

          {tenant.contact.instagramUrl && (
            <a
              href={tenant.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs p-1"
            >
              <Instagram className="h-4 w-4 text-[var(--color-accent)]" />
              <span>{tenant.contact.instagramHandle || "@instagram"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {instagramPosts.map((post, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] shadow-xs"
            >
              <ImageWrapper
                src={post.image}
                alt={post.caption}
                aspectRatio="square"
                overlay
              />
              <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white text-left">
                <Instagram className="h-5 w-5 text-[var(--color-accent)] mb-2" />
                <p className="text-xs font-light leading-snug line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
