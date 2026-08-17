import { enDictionary } from "./locales/en";
import { hiDictionary } from "./locales/hi";
import { teDictionary } from "./locales/te";
import { TranslationDictionary } from "./types";
import { ContentService } from "@/services/content.service";

const DICTIONARIES: Record<string, TranslationDictionary> = {
  en: enDictionary,
  hi: hiDictionary,
  te: teDictionary,
};

export class I18nService {
  /**
   * Retrieves UI translations with fallback to English
   */
  static getUiDictionary(locale: string): TranslationDictionary {
    return DICTIONARIES[locale] || DICTIONARIES.en;
  }

  /**
   * Translates a UI key with fallback
   */
  static t(key: string, locale: string = "en"): string {
    const dict = this.getUiDictionary(locale);
    if (dict[key]) return dict[key];
    return DICTIONARIES.en[key] || key;
  }

  /**
   * Loads both UI dictionary and tenant business content for a page
   */
  static async getFullTranslations(
    tenantId: string,
    locale: string,
    defaultLocale: string = "en"
  ): Promise<{ ui: TranslationDictionary; content: Record<string, string> }> {
    const ui = this.getUiDictionary(locale);
    const content = await ContentService.getContent(tenantId, locale, defaultLocale);
    return { ui, content };
  }
}
