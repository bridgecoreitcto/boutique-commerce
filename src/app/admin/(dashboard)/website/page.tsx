"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, GripVertical, Save } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Textarea } from "@/components/common/Textarea";

export default function AdminWebsitePage() {
  const [sections, setSections] = useState([
    { id: "hero", name: "Hero Banner", enabled: true, order: 1 },
    { id: "brandStory", name: "Brand Story & Heritage", enabled: true, order: 2 },
    { id: "values", name: "Craftsmanship & Values", enabled: true, order: 3 },
    { id: "collection", name: "Signature Collection Lookbook", enabled: true, order: 4 },
    { id: "store", name: "Flagship Store Sanctuary", enabled: true, order: 5 },
    { id: "instagram", name: "Instagram Editorial Showcase", enabled: true, order: 6 },
    { id: "contactCta", name: "Private Concierge CTA", enabled: true, order: 7 },
  ]);

  const [heroTitle, setHeroTitle] = useState("The Royal Symphony of Indian Silk & Handloom Couture");
  const [heroSubtitle, setHeroSubtitle] = useState(
    "Handcrafted masterworks woven by master artisans with authentic gold zari, celebrating heritage and timeless elegance for generations."
  );

  const toggleSection = (id: string) => {
    setSections(
      sections.map((sec) => (sec.id === id ? { ...sec, enabled: !sec.enabled } : sec))
    );
    toast.info("Section visibility updated");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Homepage configuration saved successfully!");
  };

  return (
    <>
      <AdminHeader title="Homepage Configuration & Sections" />

      <main className="p-8 space-y-8 max-w-5xl">
        <form onSubmit={handleSave} className="space-y-8">
          {/* Section Visibility & Ordering */}
          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Editorial Section Composition
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Toggle section visibility and configure the layout order for your template.
              </p>
            </div>

            <div className="space-y-2.5">
              {sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="flex items-center justify-between p-3.5 rounded-lg border border-neutral-200 bg-neutral-50/70 hover:bg-neutral-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <GripVertical className="h-4 w-4 text-neutral-400 cursor-grab" />
                    <span className="font-mono text-xs text-neutral-400 w-6">0{idx + 1}</span>
                    <span className="text-xs font-semibold text-neutral-800">{sec.name}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleSection(sec.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                        sec.enabled
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-neutral-200 text-neutral-600"
                      }`}
                    >
                      {sec.enabled ? (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Hero Content Settings */}
          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Hero Section Content (Default English)
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Configure primary headline and editorial subtitle. Multilingual translations are managed in the Languages tab.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                label="Hero Title"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                placeholder="Enter headline..."
              />

              <Textarea
                label="Hero Editorial Subtitle"
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                rows={3}
                placeholder="Enter subtitle..."
              />
            </div>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="gold" size="md" className="gap-2">
              <Save className="h-4 w-4" />
              <span>Save Configuration</span>
            </Button>
          </div>
        </form>
      </main>
    </>
  );
}
