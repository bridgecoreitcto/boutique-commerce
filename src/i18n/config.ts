import { LanguageConfig } from "./types";

/**
 * Master catalog of supported Indic & global languages.
 * Extensible by configuration without requiring schema migrations.
 */
export const GLOBAL_LANGUAGE_CATALOG: Record<string, Omit<LanguageConfig, "enabled" | "isDefault">> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    dir: "ltr",
  },
  hi: {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    dir: "ltr",
  },
  te: {
    code: "te",
    name: "Telugu",
    nativeName: "తెలుగు",
    dir: "ltr",
  },
  ta: {
    code: "ta",
    name: "Tamil",
    nativeName: "தமிழ்",
    dir: "ltr",
  },
  kn: {
    code: "kn",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    dir: "ltr",
  },
  ml: {
    code: "ml",
    name: "Malayalam",
    nativeName: "മലയാളം",
    dir: "ltr",
  },
  mr: {
    code: "mr",
    name: "Marathi",
    nativeName: "मराठी",
    dir: "ltr",
  },
  bn: {
    code: "bn",
    name: "Bengali",
    nativeName: "বাংলা",
    dir: "ltr",
  },
  gu: {
    code: "gu",
    name: "Gujarati",
    nativeName: "ગુજરાતી",
    dir: "ltr",
  },
  pa: {
    code: "pa",
    name: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
    dir: "ltr",
  },
};

export const DEFAULT_LOCALE = "en";

/**
 * Resolves full language config for a tenant based on its enabled language codes
 */
export function resolveTenantLanguages(
  enabledCodes: string[] = ["en"],
  defaultCode: string = "en"
): LanguageConfig[] {
  return enabledCodes.map((code) => {
    const catalogItem = GLOBAL_LANGUAGE_CATALOG[code] || {
      code,
      name: code.toUpperCase(),
      nativeName: code.toUpperCase(),
      dir: "ltr",
    };

    return {
      ...catalogItem,
      enabled: true,
      isDefault: code === defaultCode,
    };
  });
}
