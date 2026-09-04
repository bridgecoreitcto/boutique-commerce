import React from "react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { TenantProvider } from "@/tenant/tenant.context";
import { getTheme, getThemeCssVariables } from "@/themes";
import { I18nService } from "@/i18n/i18n.service";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";

export interface PublicLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tenant = await resolveTenant();

  return {
    title: {
      template: `%s | ${tenant.branding.brandName}`,
      default: `${tenant.branding.brandName} | ${tenant.branding.tagline || "Luxury Handloom Sarees"}`,
    },
    description:
      tenant.branding.tagline ||
      "Explore handcrafted Indian and handloom sarees, pure Kanjeevaram silks, Gadwal, Pochampally, and Uppada weaves.",
    alternates: {
      canonical: `/${locale}`,
      languages: tenant.enabledLanguages.reduce((acc, lang) => {
        acc[lang] = `/${lang}`;
        return acc;
      }, {} as Record<string, string>),
    },
  };
}

export default async function PublicLayout({ children, params }: PublicLayoutProps) {
  const { locale } = await params;
  const tenant = await resolveTenant();

  // Validate locale against tenant enabled languages
  if (!tenant.enabledLanguages.includes(locale)) {
    // If not supported, fallback or notFound
  }

  const theme = getTheme(tenant.theme);
  const themeCssVars = getThemeCssVariables(theme);
  const { ui } = await I18nService.getFullTranslations(
    tenant.id,
    locale,
    tenant.defaultLanguage
  );

  return (
    <TenantProvider tenant={tenant}>
      <div
        className="min-h-screen flex flex-col transition-colors duration-300"
        style={themeCssVars as React.CSSProperties}
      >
        <Header locale={locale} ui={ui} />
        <main className="flex-1 w-full">{children}</main>
        <Footer tenant={tenant} locale={locale} ui={ui} />
      </div>
    </TenantProvider>
  );
}
