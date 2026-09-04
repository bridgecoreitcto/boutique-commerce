"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Container } from "@/components/common/Container";

export interface CustomerReviewsSectionProps {
  tenant: TenantConfig;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}

export function CustomerReviewsSection({}: CustomerReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(2); // default center

  const reviews = [
    {
      id: 1,
      name: "Dr. Ananya Reddy",
      location: "Hyderabad, Telangana",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
      saree: "Bridal Kanjeevaram Silk Saree",
      quote:
        "The Kanjeevaram saree is absolutely gorgeous! The zari border is so rich and the pure silk feels soft and comfortable. The team showed me the whole saree on a video call before shipping. Highly recommended for wedding shopping!",
    },
    {
      id: 2,
      name: "Lakshmi Narayanan",
      location: "Chennai, Tamil Nadu",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
      saree: "Gadwal Handloom Zari Saree",
      quote:
        "Ordered a pure Gadwal saree for a family festival. The color combination is stunning and the handloom weave is top quality. Very happy with the fast delivery and packaging.",
    },
    {
      id: 3,
      name: "Sunita Rao",
      location: "Bengaluru, Karnataka",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
      saree: "Pure Uppada Jamdani Saree",
      quote:
        "I was searching for an authentic lightweight Uppada silk saree for my daughter's engagement. Swarna delivered the perfect saree directly from master weavers. Everyone praised the drape!",
    },
    {
      id: 4,
      name: "Lavanya Varma",
      location: "Visakhapatnam, Andhra Pradesh",
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=160&q=80",
      saree: "Pochampally Ikkat Silk Saree",
      quote:
        "100% genuine handloom with authentic Silk Mark. The geometric Ikkat motifs and rich pallu are woven to perfection. Truly trustworthy saree store with fair weaver prices.",
    },
    {
      id: 5,
      name: "Meera Krishnan",
      location: "Dallas, Texas (USA)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
      saree: "Dharmavaram Traditional Silk Saree",
      quote:
        "Ordered from the US for our temple wedding ceremony. The saree reached safely in 5 days. Their WhatsApp customer support answered all my questions patiently with real videos.",
    },
  ];

  const current = reviews[activeIndex];

  return (
    <section id="customer-reviews" className="w-full bg-[#FCFBF7] py-14 sm:py-20 border-b border-[#EFECE6] text-center">
      <Container size="md">
        <div className="space-y-6 max-w-2xl mx-auto">
          {/* Section Heading */}
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
              Real Experiences
            </p>
            <h2 className="font-[family-name:var(--font-heading-family)] text-3xl sm:text-4xl font-normal text-[#111111] tracking-normal">
              What Customers Are Saying
            </h2>
          </div>

          {/* Row of 5 Circular Customer Avatars */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 pt-2">
            {reviews.map((rev, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "ring-3 ring-[#D4AF37] ring-offset-2 scale-110 shadow-[0_4px_16px_rgba(212,175,55,0.35)]"
                      : "opacity-60 hover:opacity-100 hover:scale-105"
                  }`}
                  aria-label={`View review from ${rev.name}`}
                >
                  <Image
                    src={rev.avatar}
                    alt={rev.name}
                    fill
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* 5 Golden Stars */}
          <div className="flex items-center justify-center gap-1.5 text-[#D4AF37] pt-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-[#D4AF37] text-[#D4AF37] drop-shadow-xs" />
            ))}
          </div>

          {/* Review Text */}
          <blockquote className="text-sm sm:text-base text-[#444444] leading-relaxed font-normal min-h-[90px] flex items-center justify-center px-4">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          {/* Customer Details */}
          <div className="space-y-1 pt-1">
            <h3 className="font-semibold text-sm sm:text-base text-[#111111] tracking-wide">
              {current.name}
            </h3>
            <p className="text-xs text-[#666666]">
              {current.location} • <span className="text-[#B88B2A] font-semibold">{current.saree}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
