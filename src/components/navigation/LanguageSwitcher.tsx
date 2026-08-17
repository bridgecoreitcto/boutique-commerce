"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useTenant } from "@/tenant/tenant.context";
import { GLOBAL_LANGUAGE_CATALOG } from "@/i18n/config";
import { cn } from "@/lib/utils";

export interface LanguageSwitcherProps {
  currentLocale: string;
  variant?: "header" | "footer" | "minimal";
}

export function LanguageSwitcher({
  currentLocale,
  variant = "header",
}: LanguageSwitcherProps) {
  const tenant = useTenant();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const enabledLanguages = tenant.enabledLanguages || ["en"];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageChange = (newLocale: string) => {
    setIsOpen(false);
    if (newLocale === currentLocale) return;

    // Replace locale in path
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && enabledLanguages.includes(segments[0])) {
      segments[0] = newLocale;
    } else {
      segments.unshift(newLocale);
    }
    const newPath = `/${segments.join("/")}`;
    router.push(newPath);
  };

  const currentLangConfig = GLOBAL_LANGUAGE_CATALOG[currentLocale] || {
    name: currentLocale.toUpperCase(),
    nativeName: currentLocale.toUpperCase(),
  };

  // Header displays compact code (EN, HI, TE), Footer displays full native name (English, हिन्दी, తెలుగు)
  const displayText =
    variant === "footer"
      ? currentLangConfig.nativeName
      : currentLocale.toUpperCase();

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer rounded-full shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]",
          variant === "header" &&
            "px-2.5 py-1 text-xs font-semibold tracking-wider uppercase bg-[var(--color-surface)] border border-[var(--color-border-gold)]/60 text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:shadow-xs",
          variant === "footer" &&
            "px-3 py-1.5 text-xs font-medium bg-white/5 border border-white/20 text-white/90 hover:border-[var(--color-accent)] hover:text-white",
          variant === "minimal" &&
            "px-2 py-1 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        )}
        aria-label={`Change language, currently ${currentLangConfig.name}`}
        aria-expanded={isOpen}
      >
        <Globe className="h-3.5 w-3.5 text-[var(--color-accent)] shrink-0" />
        <span
          className={cn(
            variant === "header"
              ? "font-semibold text-[11px] sm:text-xs tracking-wider"
              : "font-medium text-xs tracking-normal"
          )}
        >
          {displayText}
        </span>
        <ChevronDown
          className={cn(
            "h-3 w-3 transition-transform duration-200 shrink-0",
            variant === "footer"
              ? "text-white/60"
              : "text-[var(--color-text-muted)]",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute w-44 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-border-gold)]/60 shadow-xl z-50 py-1.5 animate-in fade-in-80 zoom-in-95",
            variant === "footer"
              ? "bottom-full mb-2 left-0 origin-bottom-left"
              : "right-0 mt-2 origin-top-right"
          )}
        >
          <div className="px-3 py-1 text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] border-b border-[var(--color-border)] mb-1 font-semibold">
            Select Language
          </div>
          {enabledLanguages.map((code) => {
            const lang = GLOBAL_LANGUAGE_CATALOG[code] || {
              name: code.toUpperCase(),
              nativeName: code.toUpperCase(),
            };
            const isSelected = code === currentLocale;

            return (
              <button
                key={code}
                onClick={() => handleLanguageChange(code)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-xs transition-colors text-left cursor-pointer",
                  isSelected
                    ? "bg-[var(--color-surface)] text-[var(--color-primary)] font-semibold"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)]/60 hover:text-[var(--color-text-primary)]"
                )}
              >
                <div>
                  <span className="block font-medium">{lang.nativeName}</span>
                  <span className="text-[10px] text-[var(--color-text-muted)]">
                    {lang.name}
                  </span>
                </div>
                {isSelected && (
                  <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
