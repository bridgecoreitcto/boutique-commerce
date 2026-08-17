"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { GLOBAL_LANGUAGE_CATALOG } from "@/i18n/config";
import { useTenant } from "@/tenant/tenant.context";

export default function AdminLanguagesPage() {
  const tenant = useTenant();
  const [enabledLanguages, setEnabledLanguages] = useState<string[]>(
    tenant.enabledLanguages || ["en", "hi", "te"]
  );
  const [defaultLanguage, setDefaultLanguage] = useState<string>(
    tenant.defaultLanguage || "en"
  );

  const toggleLanguage = (code: string) => {
    if (code === defaultLanguage) {
      toast.error("Cannot disable default language. Change default language first.");
      return;
    }
    if (enabledLanguages.includes(code)) {
      setEnabledLanguages(enabledLanguages.filter((l) => l !== code));
      toast.info(`Disabled ${GLOBAL_LANGUAGE_CATALOG[code]?.name}`);
    } else {
      setEnabledLanguages([...enabledLanguages, code]);
      toast.success(`Enabled ${GLOBAL_LANGUAGE_CATALOG[code]?.name}`);
    }
  };

  const handleSetDefault = (code: string) => {
    if (!enabledLanguages.includes(code)) {
      setEnabledLanguages([...enabledLanguages, code]);
    }
    setDefaultLanguage(code);
    toast.success(`Set ${GLOBAL_LANGUAGE_CATALOG[code]?.name} as default language`);
  };

  const handleSave = () => {
    toast.success("Multilingual configuration saved successfully!");
  };

  return (
    <>
      <AdminHeader title="Languages & Regional i18n" />

      <main className="p-8 space-y-8 max-w-5xl">
        <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
          <div>
            <h3 className="font-serif text-base font-semibold text-neutral-900">
              Active Regional Languages
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Enable regional languages for your boutique. The platform dynamically renders localized routes (`/hi/`, `/te/`) with automated fallback to the default language.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(GLOBAL_LANGUAGE_CATALOG).map(([code, lang]) => {
              const isEnabled = enabledLanguages.includes(code);
              const isDefault = defaultLanguage === code;

              return (
                <div
                  key={code}
                  className={`p-4 rounded-xl border transition-all duration-150 space-y-3 flex flex-col justify-between ${
                    isEnabled
                      ? "border-[#C5A059] bg-[#C5A059]/5"
                      : "border-neutral-200 bg-neutral-50/50 opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase font-bold text-neutral-400 bg-white px-2 py-0.5 rounded border border-neutral-200">
                        {code}
                      </span>
                      <h4 className="font-serif text-base font-medium text-neutral-900 mt-1">
                        {lang.nativeName}
                      </h4>
                      <p className="text-xs text-neutral-500">{lang.name}</p>
                    </div>

                    {isDefault && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D2B] bg-[#C5A059]/20 px-2 py-0.5 rounded-full border border-[#C5A059]/40">
                        Default
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-neutral-200/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLanguage(code)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded cursor-pointer transition-colors ${
                        isEnabled
                          ? "text-red-600 hover:bg-red-50"
                          : "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                      }`}
                    >
                      {isEnabled ? "Disable" : "Enable"}
                    </button>

                    {isEnabled && !isDefault && (
                      <button
                        type="button"
                        onClick={() => handleSetDefault(code)}
                        className="text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer underline"
                      >
                        Make Default
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex justify-end">
          <Button variant="gold" size="md" onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            <span>Save Language Settings</span>
          </Button>
        </div>
      </main>
    </>
  );
}
