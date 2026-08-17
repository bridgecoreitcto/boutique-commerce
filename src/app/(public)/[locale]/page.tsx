import React from "react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { getTemplate } from "@/templates";
import { I18nService } from "@/i18n/i18n.service";

export interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const tenant = await resolveTenant();
  const translations = await I18nService.getFullTranslations(
    tenant.id,
    locale,
    tenant.defaultLanguage
  );

  const templateDef = getTemplate(tenant.template);
  const TemplateComponent = templateDef.Component;

  return (
    <TemplateComponent
      tenant={tenant}
      locale={locale}
      translations={translations}
      sections={templateDef.defaultSections}
    />
  );
}
