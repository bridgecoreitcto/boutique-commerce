import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";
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

  return (
    <footer className="bg-[var(--color-secondary)] text-[var(--color-secondary-fg)] border-t border-[var(--color-border-gold)]/40 pt-16 pb-12 relative">
      {/* Top subtle golden hairline accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-70" />

      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Heritage */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-full bg-white/5 border border-[var(--color-border-gold)]/60 text-[var(--color-accent)] shrink-0">
                <LotusIcon size={20} />
              </div>
              <h3 className="font-[family-name:var(--font-heading-family)] text-2xl tracking-[0.18em] uppercase text-[var(--color-accent)] font-medium">
                {tenant.branding.brandName}
              </h3>
            </div>
            <p className="text-xs text-white/75 leading-relaxed max-w-sm font-light">
              {tenant.branding.tagline ||
                "Dedicated to the preservation of authentic Indian silk weaving traditions and artisanal mastery."}
            </p>
            <div className="pt-2">
              <LanguageSwitcher currentLocale={locale} variant="footer" />
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
              Curations & Boutique
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75 font-light" aria-label="Footer Navigation">
              <li>
                <Link
                  href={`/${locale}`}
                  className="hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs py-0.5"
                >
                  {ui["nav.home"] || "Home"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/about`}
                  className="hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs py-0.5"
                >
                  {ui["nav.about"] || "Our Heritage"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/collection`}
                  className="hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs py-0.5"
                >
                  {ui["nav.collection"] || "Collections"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/visit-us`}
                  className="hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs py-0.5"
                >
                  {ui["nav.visitUs"] || "Visit Boutique"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact`}
                  className="hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs py-0.5"
                >
                  {ui["nav.contact"] || "Concierge"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Flagship Store Details */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
              {ui["common.address"] || "Flagship Boutique"}
            </h4>
            <div className="space-y-3 text-xs text-white/75 font-light">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <span>
                  {tenant.location.storeName}
                  <br />
                  {tenant.location.addressLine1}
                  {tenant.location.addressLine2 && `, ${tenant.location.addressLine2}`}
                  <br />
                  {tenant.location.city}, {tenant.location.state} – {tenant.location.postalCode}
                </span>
              </p>
              <div className="pl-6.5 text-[11px] text-white/65 space-y-1">
                <p>
                  <span className="font-medium text-white/85">Mon–Sat:</span>{" "}
                  {tenant.location.openingHours.weekdays}
                </p>
                <p>
                  <span className="font-medium text-white/85">Sun:</span>{" "}
                  {tenant.location.openingHours.weekends}
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Private Concierge */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
              Private Concierge
            </h4>
            <ul className="space-y-3 text-xs text-white/75 font-light">
              <li>
                <a
                  href={`tel:${tenant.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs"
                >
                  <Phone className="h-4 w-4 text-[var(--color-accent)] shrink-0" />
                  <span>{tenant.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp Direct Connect</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${tenant.contact.email}`}
                  className="flex items-center gap-2.5 hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs"
                >
                  <Mail className="h-4 w-4 text-[var(--color-accent)] shrink-0" />
                  <span>{tenant.contact.email}</span>
                </a>
              </li>
              {tenant.contact.instagramUrl && (
                <li>
                  <a
                    href={tenant.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs"
                  >
                    <Instagram className="h-4 w-4 text-[var(--color-accent)] shrink-0" />
                    <span>{tenant.contact.instagramHandle || "Instagram"}</span>
                  </a>
                </li>
              )}
              {tenant.contact.facebookUrl && (
                <li>
                  <a
                    href={tenant.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-[var(--color-accent)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs"
                  >
                    <Facebook className="h-4 w-4 text-[var(--color-accent)] shrink-0" />
                    <span>Facebook</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
          <p>
            © {currentYear} {tenant.branding.brandName.toUpperCase()}. {ui["common.allRightsReserved"] || "All rights reserved."}
          </p>
          <p className="flex items-center gap-1 text-white/60">
            <span>Powered by</span>
            <a
              href="https://www.bridgecoreit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-muted)] transition-colors underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs font-medium"
            >
              BridgecoreIT
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
