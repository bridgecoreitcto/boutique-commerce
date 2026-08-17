"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { useTenant } from "@/tenant/tenant.context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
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
    { href: `/${locale}`, label: ui["nav.home"] || "Home" },
    { href: `/${locale}/about`, label: ui["nav.about"] || "Our Heritage" },
    { href: `/${locale}/collection`, label: ui["nav.collection"] || "Collections" },
    { href: `/${locale}/visit-us`, label: ui["nav.visitUs"] || "Visit Boutique" },
    { href: `/${locale}/contact`, label: ui["nav.contact"] || "Concierge" },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled
            ? "bg-[var(--color-background)]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.04)] border-b border-[var(--color-border)] py-3"
            : "bg-[var(--color-background)]/85 backdrop-blur-sm border-b border-[var(--color-border)]/60 py-4 sm:py-5"
        )}
      >
        {/* Top subtle golden hairline accent */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-60" />

        <Container size="xl">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Name */}
            <Link
              href={`/${locale}`}
              className="group flex items-center gap-3 text-left focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs p-1 -m-1"
            >
              <div className="p-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-gold)]/60 text-[var(--color-accent)] group-hover:scale-105 transition-transform duration-300 shadow-xs">
                <LotusIcon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-heading-family)] text-2xl sm:text-3xl font-medium tracking-[0.18em] uppercase text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)]">
                  {tenant.branding.brandName}
                </span>
                {tenant.branding.tagline && (
                  <span className="hidden sm:inline-block text-[8.5px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] font-medium -mt-0.5">
                    {tenant.branding.tagline}
                  </span>
                )}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-200 relative py-1.5 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xs",
                      isActive
                        ? "text-[var(--color-primary)] font-semibold"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-muted)] to-[var(--color-accent)] animate-in fade-in duration-300" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Bar */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <LanguageSwitcher currentLocale={locale} variant="header" />

              {/* Elevated Book Appointment CTA Button */}
              <button
                type="button"
                onClick={() => setIsAppointmentModalOpen(true)}
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-accent)] border border-[var(--color-border-gold)]/80 hover:border-[var(--color-accent)] hover:shadow-[0_4px_20px_var(--color-gold-glow)] transition-all duration-300 font-semibold text-xs tracking-wider uppercase group cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] shadow-xs"
              >
                <Calendar className="h-3.5 w-3.5 text-[var(--color-accent)] group-hover:scale-110 transition-transform duration-200" />
                <span>{ui["nav.bookAppointment"] || "Book Appointment"}</span>
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-[var(--radius-sm)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pt-4 border-t border-[var(--color-border)] animate-in slide-in-from-top-3 duration-250">
              <nav className="flex flex-col space-y-2 pb-4" aria-label="Mobile Navigation">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "px-3.5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium rounded-[var(--radius-sm)] transition-colors",
                        isActive
                          ? "bg-[var(--color-surface)] text-[var(--color-primary)] font-semibold border-l-2 border-[var(--color-accent)]"
                          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)]/60 hover:text-[var(--color-text-primary)]"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <div className="pt-3 flex flex-col gap-2.5 border-t border-[var(--color-border)]/60 mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAppointmentModalOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-[var(--radius-md)] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-accent)] font-semibold text-xs uppercase tracking-wider shadow-md hover:shadow-lg border border-[var(--color-border-gold)] cursor-pointer"
                  >
                    <Calendar className="h-4 w-4 text-[var(--color-accent)]" />
                    <span>{ui["nav.bookAppointment"] || "Book Appointment"}</span>
                  </button>

                  <a
                    href={`tel:${tenant.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="w-full"
                  >
                    <Button variant="outline" size="sm" className="w-full gap-2 border-[var(--color-border)]">
                      <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                      <span>{ui["common.callNow"] || "Call Boutique"}</span>
                    </Button>
                  </a>
                </div>
              </nav>
            </div>
          )}
        </Container>
      </header>

      {/* Interactive Luxury Concierge Booking Dialog */}
      <BookAppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        tenant={tenant}
      />
    </>
  );
}
