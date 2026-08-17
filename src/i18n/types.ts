export interface LanguageConfig {
  code: string;        // e.g. "en", "hi", "te"
  name: string;        // English name: "English", "Hindi", "Telugu"
  nativeName: string;  // "English", "हिन्दी", "తెలుగు"
  enabled: boolean;
  isDefault: boolean;
  dir?: "ltr" | "rtl";
}

export type TranslationDictionary = Record<string, string>;

export interface ContentTranslationRecord {
  tenantId: string;
  contentKey: string;
  languageCode: string;
  value: string;
}
