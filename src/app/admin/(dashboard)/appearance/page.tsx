"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Check, Save } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { THEME_REGISTRY } from "@/themes";
import { useTenant } from "@/tenant/tenant.context";

export default function AdminAppearancePage() {
  const tenant = useTenant();
  const [activeThemeId, setActiveThemeId] = useState(tenant.theme || "swarna-gold");

  const themes = Object.values(THEME_REGISTRY);

  const handleSave = () => {
    toast.success(`Theme updated to ${THEME_REGISTRY[activeThemeId]?.name || activeThemeId}!`);
  };

  return (
    <>
      <AdminHeader title="Theme & Appearance Management" />

      <main className="p-8 space-y-8 max-w-5xl">
        <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
          <div>
            <h3 className="font-serif text-base font-semibold text-neutral-900">
              Select Active Theme
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Select a curated luxury theme. Each theme configures tailored color tokens, typography scales, and borders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {themes.map((theme) => {
              const isSelected = theme.id === activeThemeId;

              return (
                <div
                  key={theme.id}
                  onClick={() => setActiveThemeId(theme.id)}
                  className={`p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 space-y-4 ${
                    isSelected
                      ? "border-[#C5A059] bg-[#C5A059]/5 shadow-sm"
                      : "border-neutral-200 hover:border-neutral-300 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-base font-semibold text-neutral-900">
                      {theme.name}
                    </h4>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8C6D2B] bg-[#C5A059]/20 px-2 py-0.5 rounded-full">
                        <Check className="h-3 w-3" />
                        Active
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {theme.description}
                  </p>

                  {/* Color Swatch Bar */}
                  <div className="pt-2 border-t border-neutral-200/60">
                    <p className="text-[10px] uppercase font-semibold text-neutral-400 mb-1.5 tracking-wider">
                      Color Palette Swatches
                    </p>
                    <div className="flex items-center gap-2">
                      <div
                        className="h-7 w-7 rounded-full shadow-xs border border-neutral-200"
                        style={{ backgroundColor: theme.colors.primary }}
                        title="Primary Color"
                      />
                      <div
                        className="h-7 w-7 rounded-full shadow-xs border border-neutral-200"
                        style={{ backgroundColor: theme.colors.accent }}
                        title="Accent Gold"
                      />
                      <div
                        className="h-7 w-7 rounded-full shadow-xs border border-neutral-200"
                        style={{ backgroundColor: theme.colors.background }}
                        title="Background Foundation"
                      />
                      <div
                        className="h-7 w-7 rounded-full shadow-xs border border-neutral-200"
                        style={{ backgroundColor: theme.colors.surface }}
                        title="Surface Alabaster"
                      />
                      <div
                        className="h-7 w-7 rounded-full shadow-xs border border-neutral-200"
                        style={{ backgroundColor: theme.colors.secondary }}
                        title="Midnight Secondary"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex justify-end">
          <Button variant="gold" size="md" onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            <span>Apply Theme</span>
          </Button>
        </div>
      </main>
    </>
  );
}
