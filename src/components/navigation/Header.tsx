"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Video, Search, ShoppingBag } from "lucide-react";
import { useTenant } from "@/tenant/tenant.context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { AnnouncementBar } from "./AnnouncementBar";
import { LotusIcon } from "@/components/common/LotusIcon";
import { BookAppointmentModal } from "@/components/store/BookAppointmentModal";
import { cn } from "@/lib/utils";

export interface HeaderProps {
  locale: string;
  ui: Record<string, string>;
}

export function Header({ locale, ui }: HeaderProps) {
  const tenant = useTenant();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}`, label: ui["nav.home"] || "HOME" },
    { href: `/${locale}/collection?category=kanjeevaram`, label: ui["nav.kanjeevaram"] || "KANJEEVARAM" },
    { href: `/${locale}/collection?category=gadwal`, label: ui["nav.gadwal"] || "GADWAL" },
    { href: `/${locale}/collection?category=pochampally`, label: ui["nav.pochampally"] || "POCHAMPALLY" },
    { href: `/${locale}/collection?category=uppada`, label: ui["nav.uppada"] || "UPPADA" },
    { href: `/${locale}#collections-grid`, label: ui["nav.shopByCategory"] || "SHOP BY CATEGORY" },
    { href: `/${locale}#customer-reviews`, label: ui["sections.reviews.badge"] || "REVIEWS" },
    { href: `/${locale}/visit-us`, label: ui["nav.visitUs"] || "VISIT STORE" },
    { href: `/${locale}/contact`, label: ui["nav.contact"] || "CONTACT US" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <AnnouncementBar tenant={tenant} ui={ui} />

      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300 bg-white border-b border-[#EFECE6]",
          isScrolled ? "shadow-[0_4px_20px_rgba(212,175,55,0.12)] py-2" : "py-3"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top Row: Mobile Menu | Centered Brand Logo | Right Actions */}
          <div className="flex items-center justify-between gap-4 py-1">
            {/* Left: Mobile hamburger or Search on desktop */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-xs text-[#111111] hover:bg-[#FCFBF7] cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>

              <Link
                href={`/${locale}/collection`}
                className="hidden lg:flex items-center gap-1.5 text-xs text-[#666666] hover:text-[#D4AF37] transition-colors"
              >
                <Search className="h-4 w-4" />
                <span className="text-[11px] tracking-wider uppercase font-medium">Search Sarees</span>
              </Link>
            </div>

            {/* Center: Brand Logo */}
            <Link
              href={`/${locale}`}
              className="flex flex-col items-center text-center group py-1"
            >
              <div className="text-[#D4AF37] group-hover:scale-105 transition-transform duration-300 mb-1">
                <LotusIcon size={28} />
              </div>
              <span className="font-[family-name:var(--font-heading-family)] text-2xl sm:text-3xl font-semibold tracking-[0.22em] uppercase text-[#111111] leading-tight group-hover:text-[#D4AF37] transition-colors">
                {tenant.branding.brandName}
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] font-semibold mt-0.5">
                {tenant.branding.tagline || "INDIAN & HANDLOOM SAREES"}
              </span>
            </Link>

            {/* Right: Actions */}
            <div className="flex items-center gap-3 sm:gap-4">
              <LanguageSwitcher currentLocale={locale} variant="header" />

              {/* Video Call CTA Pill */}
              <button
                type="button"
                onClick={() => setIsAppointmentModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#111111] border-2 border-[#D4AF37] hover:bg-[#FFFDF9] hover:border-[#B88B2A] hover:shadow-[0_2px_12px_rgba(212,175,55,0.3)] transition-all text-[11px] font-bold tracking-wide uppercase cursor-pointer"
              >
                <Video className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Video Call</span>
              </button>

              {/* Shopping Bag / Cart */}
              <Link
                href={`/${locale}/collection`}
                className="text-[#111111] hover:text-[#D4AF37] transition-colors p-1"
                aria-label="View Collections"
              >
                <ShoppingBag className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Bottom Row: Centered Desktop Navigation Bar */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 pt-3 pb-1 border-t border-[#EFECE6] mt-2"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== `/${locale}` && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-[11px] xl:text-[12px] uppercase font-bold tracking-[0.14em] transition-colors duration-200 py-1 border-b-2",
                    isActive
                      ? "text-[#D4AF37] border-[#D4AF37]"
                      : "text-[#222222] border-transparent hover:text-[#D4AF37] hover:border-[#D4AF37]/50"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-[#EFECE6] animate-in slide-in-from-top-2 duration-200">
              <nav className="flex flex-col space-y-1 pb-3 text-left">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-xs uppercase tracking-[0.16em] font-medium text-[#111111] hover:bg-[#FCFBF7] rounded-xs"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-3 flex flex-col gap-2 border-t border-[#EFECE6] mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAppointmentModalOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FCFBF7] text-[#111111] border-2 border-[#D4AF37] font-bold text-xs uppercase tracking-wider shadow-xs"
                  >
                    <Video className="h-4 w-4 text-[#D4AF37]" />
                    <span>Book Live Video Call</span>
                  </button>

                  <a
                    href={`tel:${tenant.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-full border border-[#EFECE6] text-xs text-[#222222]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Call Store: {tenant.contact.phone}</span>
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Appointment Modal */}
      <BookAppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        tenant={tenant}
      />
    </>
  );
}
