"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useTenant } from "@/tenant/tenant.context";

export default function AdminStorePage() {
  const tenant = useTenant();

  const [storeName, setStoreName] = useState(tenant.location.storeName);
  const [addressLine1, setAddressLine1] = useState(tenant.location.addressLine1);
  const [addressLine2, setAddressLine2] = useState(tenant.location.addressLine2 || "");
  const [city, setCity] = useState(tenant.location.city);
  const [state, setState] = useState(tenant.location.state);
  const [postalCode, setPostalCode] = useState(tenant.location.postalCode);
  const [phone, setPhone] = useState(tenant.contact.phone);
  const [whatsapp, setWhatsapp] = useState(tenant.contact.whatsappNumber);
  const [email, setEmail] = useState(tenant.contact.email);
  const [googleMapsUrl, setGoogleMapsUrl] = useState(tenant.location.googleMapsUrl || "");
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState(tenant.location.googleMapsEmbedUrl || "");
  const [weekdayHours, setWeekdayHours] = useState(tenant.location.openingHours.weekdays);
  const [weekendHours, setWeekendHours] = useState(tenant.location.openingHours.weekends);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Store and concierge details updated successfully!");
  };

  return (
    <>
      <AdminHeader title="Store Sanctuary & Concierge Settings" />

      <main className="p-8 space-y-8 max-w-5xl">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Physical Store Location */}
          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Flagship Boutique Location
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Physical address displayed on public Visit Us and Contact pages.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                label="Store Name"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Address Line 1"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  required
                />
                <Input
                  label="Address Line 2 (Landmark)"
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
                <Input
                  label="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                />
                <Input
                  label="Postal Code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </div>
            </div>
          </Card>

          {/* Concierge & Communication Channels */}
          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Concierge & Digital Integrations
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Direct customer contact channels and appointment coordination numbers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="WhatsApp Number (with country code)"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+919876543210"
                required
              />
              <Input
                label="Store Telephone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Input
                label="Concierge Email"
                value={email}
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Input
                label="Google Maps Direct Link"
                value={googleMapsUrl}
                onChange={(e) => setGoogleMapsUrl(e.target.value)}
                placeholder="https://maps.google.com/?q=..."
              />
              <Input
                label="Google Maps Embed URL"
                value={googleMapsEmbedUrl}
                onChange={(e) => setGoogleMapsEmbedUrl(e.target.value)}
                placeholder="https://maps.google.com/maps?..."
              />
            </div>
          </Card>

          {/* Operating Hours */}
          <Card variant="default" className="p-6 bg-white border-neutral-200 space-y-6">
            <div>
              <h3 className="font-serif text-base font-semibold text-neutral-900">
                Boutique Salon Operating Hours
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Timings for public viewing and bridal appointments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Monday – Saturday Hours"
                value={weekdayHours}
                onChange={(e) => setWeekdayHours(e.target.value)}
                placeholder="10:30 AM – 8:30 PM"
              />
              <Input
                label="Sunday Hours"
                value={weekendHours}
                onChange={(e) => setWeekendHours(e.target.value)}
                placeholder="11:00 AM – 9:00 PM"
              />
            </div>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="gold" size="md" className="gap-2">
              <Save className="h-4 w-4" />
              <span>Save Store Information</span>
            </Button>
          </div>
        </form>
      </main>
    </>
  );
}
