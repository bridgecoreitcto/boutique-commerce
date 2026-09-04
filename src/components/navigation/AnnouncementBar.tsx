"use client";

import React from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { TenantConfig } from "@/tenant/types";

export interface AnnouncementBarProps {
  tenant: TenantConfig;
  ui: Record<string, string>;
}

export function AnnouncementBar({ tenant, ui }: AnnouncementBarProps) {
  const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello Swarna, I need assistance with an order / saree inquiry."
  )}`;

  const announcementText =
    ui["announcement.message"] ||
    "✨ Free Shipping on All Prepaid Orders Across India | Direct from Master Weavers";

  return (
    <aside aria-label="Announcement Bar" className="w-full bg-[#FFFDF9] text-[#111111] py-2 px-3 text-[11px] sm:text-xs border-b border-[#EFECE6] relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left spacer for symmetry */}
        <div className="hidden md:block w-32" />

        {/* Center Message */}
        <div className="flex items-center gap-2 overflow-hidden text-center flex-1 justify-center">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
          <span className="font-medium tracking-wide text-[#111111]">
            {announcementText}
          </span>
        </div>

        {/* Right WhatsApp Order Link */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#D4AF37] transition-colors font-semibold text-[11px]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
            <span>WhatsApp: {tenant.contact.phone}</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
