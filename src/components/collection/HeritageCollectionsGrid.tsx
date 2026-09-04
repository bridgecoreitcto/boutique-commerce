import React from "react";
import Link from "next/link";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Container } from "@/components/common/Container";
import { ImageWrapper } from "@/components/common/ImageWrapper";

export interface HeritageCollectionsGridProps {
  tenant: TenantConfig;
  locale: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}

export function HeritageCollectionsGrid({
  locale,
}: HeritageCollectionsGridProps) {
  const collectionItems = [
    {
      id: "kanjeevaram-silk",
      title: "Kanjeevaram Silk Sarees",
      categorySlug: "kanjeevaram",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "gadwal-sarees",
      title: "Gadwal Handloom Sarees",
      categorySlug: "gadwal",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "pochampally-ikkat",
      title: "Pochampally Ikkat Sarees",
      categorySlug: "pochampally",
      image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "uppada-silk",
      title: "Uppada Silk Sarees",
      categorySlug: "uppada",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "dharmavaram-silk",
      title: "Dharmavaram Silk Sarees",
      categorySlug: "dharmavaram",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "mangalagiri-cotton",
      title: "Mangalagiri & Pure Cotton",
      categorySlug: "mangalagiri",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "organza-tissue",
      title: "Organza & Tissue Sarees",
      categorySlug: "organza",
      image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "soft-silk-festive",
      title: "Soft Silk & Festive Sarees",
      categorySlug: "soft-silk",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",
    },
  ];

  return (
    <section id="collections-grid" className="w-full bg-white py-14 sm:py-20 border-b border-[#EFECE6]">
      <Container size="xl">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#D4AF37] mb-2">
            Handcrafted With Care
          </p>
          <h2 className="font-[family-name:var(--font-heading-family)] text-3xl sm:text-4xl md:text-5xl font-normal text-[#111111] tracking-normal">
            Shop by Saree Category
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto mt-3.5" />
        </div>

        {/* 2-Column Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {collectionItems.map((item) => (
            <Link
              key={item.id}
              href={`/${locale}/collection?category=${item.categorySlug}`}
              className="group relative block overflow-hidden rounded-[var(--radius-sm)] shadow-sm hover:shadow-2xl transition-all duration-500 bg-neutral-100 aspect-[4/3] sm:aspect-[4/3] border border-[#EFECE6]"
            >
              {/* Saree Image */}
              <ImageWrapper
                src={item.image}
                alt={item.title}
                aspectRatio="landscape"
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
              />

              {/* Gentle dark gradient overlay for contrast */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-300" />

              {/* Centered White + Gold Floating Pill Button */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-full bg-white text-[#111111] group-hover:shadow-[0_6px_30px_rgba(212,175,55,0.5)] group-hover:scale-105 transition-all duration-300 shadow-xl border-2 border-[#D4AF37]">
                  <span className="font-[family-name:var(--font-heading-family)] text-base sm:text-xl md:text-2xl font-normal tracking-wide text-[#111111] group-hover:text-[#9A7316] transition-colors">
                    {item.title}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
