"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useTenant } from "@/tenant/tenant.context";

export default function AdminBrandingPage() {
  const tenant = useTenant();

  const [brandName, setBrandName] = useState(tenant.branding.brandName);
  const [tagline, setTagline] = useState(tenant.branding.tagline || "");
  const [heroImage, setHeroImage] = useState(tenant.branding.editorialHeroImage || "");
  const [storyImage, setStoryImage] = useState(tenant.branding.brandStoryImage || "");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Branding and media updated successfully!");
  };

  return (
    <>
      <AdminHeader title="Branding & Media Management" />

      <main className="p-8 space-y-8 max-w-4xl">
        <form onSubmit={handleSave} className="space-y-6">
          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Identity & Tagline
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Configure core brand naming and luxury identity tokens.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                label="Brand Name"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Swarna"
                required
              />

              <Input
                label="Luxury Tagline"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. Timeless Indian Handloom & Haute Couture Sarees"
              />
            </div>
          </Card>

          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Editorial Media Assets
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                High-resolution photography URLs for the editorial hero and craftsmanship story.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                label="Hero Background Image URL"
                value={heroImage}
                onChange={(e) => setHeroImage(e.target.value)}
                placeholder="https://..."
              />

              <Input
                label="Brand Story Image URL"
                value={storyImage}
                onChange={(e) => setStoryImage(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="gold" size="md" className="gap-2">
              <Save className="h-4 w-4" />
              <span>Save Branding</span>
            </Button>
          </div>
        </form>
      </main>
    </>
  );
}
