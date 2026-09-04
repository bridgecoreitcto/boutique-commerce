"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle, Send, Check } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { Container } from "@/components/common/Container";
import { LotusIcon } from "@/components/common/LotusIcon";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface FooterProps {
  tenant: TenantConfig;
  locale: string;
  ui: Record<string, string>;
}

export function Footer({ tenant, locale, ui }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}`;
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setIsSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="bg-[#FCFBF7] text-[#111111] border-t border-[#EFECE6] pt-14 pb-10 relative">
      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-[#EFECE6] text-left">
          {/* Column 1: Brand & Heritage */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="text-[#D4AF37] shrink-0">
                <LotusIcon size={24} />
              </div>
              <h3 className="font-[family-name:var(--font-heading-family)] text-xl tracking-[0.16em] uppercase text-[#111111] font-semibold">
                {tenant.branding.brandName}
              </h3>
            </div>
            <p className="text-xs text-[#555555] leading-relaxed max-w-sm font-normal">
              {tenant.branding.tagline ||
                "Authentic Indian & handloom sarees directly from traditional master weavers with 100% Silk Mark certification."}
            </p>

            <div className="pt-1">
              <LanguageSwitcher currentLocale={locale} variant="footer" />
            </div>
          </div>

          {/* Column 2: Saree Categories */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#111111]">
              Saree Categories
            </h4>
            <ul className="space-y-2 text-xs text-[#555555] font-normal" aria-label="Footer Navigation">
              <li>
                <Link
                  href={`/${locale}/collection?category=kanjeevaram`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Kanjeevaram Silk
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=gadwal`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Gadwal Handloom
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=pochampally`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Pochampally Ikkat
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=uppada`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Uppada Silk
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=dharmavaram`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Dharmavaram Silk
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=cotton`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Mangalagiri & Cotton
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=organza`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Organza & Tissue
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection?category=soft-silk`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Soft Silk & Festive
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Store & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#111111]">
              Store & Support
            </h4>
            <div className="space-y-2.5 text-xs text-[#555555] font-normal">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  {tenant.location.storeName}, {tenant.location.addressLine1}
                  <br />
                  {tenant.location.city}, {tenant.location.state} – {tenant.location.postalCode}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>{tenant.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <span>{tenant.contact.email}</span>
              </p>
              <p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#25D366] font-semibold hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Saree Inquiry</span>
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: VIP Club & Newsletter */}
          <div className="space-y-3">
            <div className="inline-block bg-[#FFF9EB] border border-[#D4AF37]/50 px-2.5 py-0.5 rounded-xs text-[10px] font-bold uppercase tracking-wider text-[#8C6D23]">
              VIP Club • 10% Off
            </div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#111111]">
              Join Our VIP Club
            </h4>
            <p className="text-xs text-[#555555] font-normal leading-relaxed">
              Get exclusive first looks at new Indian handloom saree arrivals and festive offers.
            </p>

            {isSubscribed ? (
              <div className="p-2.5 rounded-xs bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-1.5 font-medium">
                <Check className="h-4 w-4 text-emerald-600" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full px-3 py-2 text-xs rounded-l-xs border border-[#EFECE6] bg-white text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-r-xs bg-[#111111] text-white hover:bg-[#D4AF37] hover:text-[#111111] transition-colors text-xs font-bold cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {tenant.contact.instagramUrl && (
                <a
                  href={tenant.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#777777] hover:text-[#D4AF37] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {tenant.contact.facebookUrl && (
                <a
                  href={tenant.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#777777] hover:text-[#D4AF37] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#777777]">
          <p>
            © {currentYear} {tenant.branding.brandName.toUpperCase()}. {ui["common.allRightsReserved"] || "All rights reserved."}
          </p>
          <p className="flex items-center gap-1 text-[#777777]">
            <span>Powered by</span>
            <a
              href="https://www.bridgecoreit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8C6D23] hover:underline font-bold"
            >
              BridgecoreIT
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
