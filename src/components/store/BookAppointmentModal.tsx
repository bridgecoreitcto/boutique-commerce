"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Calendar,
  Clock,
  MessageCircle,
  Phone,
  MapPin,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { LotusIcon } from "@/components/common/LotusIcon";
import { Button } from "@/components/common/Button";
import { TenantConfig } from "@/tenant/types";

export interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenant: TenantConfig;
}

const CONSULTATION_TYPES = [
  {
    id: "bridal",
    title: "Bridal & Wedding Sarees",
    description: "Exclusive Kanjeevaram, Gadwal, Uppada & festive bridal silks",
    icon: Sparkles,
  },
  {
    id: "handloom",
    title: "Exclusive Handloom Weaves",
    description: "Traditional pitloom silks, pure zari & mastercrafted textiles",
    icon: CheckCircle2,
  },
  {
    id: "styling",
    title: "Personal Drape & Occasion Styling",
    description: "One-on-one styling session with our handloom connoisseurs",
    icon: Calendar,
  },
  {
    id: "vip-visit",
    title: "Flagship Boutique VIP Tour",
    description: "Private walkthrough of our full collection in Chaitanyapuri",
    icon: MapPin,
  },
];

const TIME_SLOTS = [
  "Morning (11:00 AM - 02:00 PM)",
  "Afternoon (02:00 PM - 05:00 PM)",
  "Evening (05:00 PM - 08:30 PM)",
];

export function BookAppointmentModal({
  isOpen,
  onClose,
  tenant,
}: BookAppointmentModalProps) {
  const [selectedService, setSelectedService] = useState(CONSULTATION_TYPES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [selectedDate, setSelectedDate] = useState("This Weekend");

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const currentServiceObj =
    CONSULTATION_TYPES.find((s) => s.id === selectedService) ||
    CONSULTATION_TYPES[0];

  const cleanPhone = tenant.contact.phone.replace(/[^0-9+]/g, "");
  const cleanWhatsapp = tenant.contact.whatsappNumber.replace(/[^0-9]/g, "");

  // Formatted bespoke WhatsApp message
  const whatsappBookingMessage = encodeURIComponent(
    `Hello Swarna Handloom Sarees Concierge,\n\nI would like to book a Private Boutique Consultation:\n• Experience: ${currentServiceObj.title}\n• Preferred Date: ${selectedDate}\n• Preferred Time Slot: ${selectedSlot}\n\nPlease confirm availability for my visit. Thank you!`
  );

  const whatsappBookingUrl = `https://wa.me/${cleanWhatsapp}?text=${whatsappBookingMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Dark Ambient Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-modal-title"
        className="relative w-full max-w-2xl bg-[var(--color-surface-card)] border border-[var(--color-border-gold)]/70 rounded-[var(--radius-lg)] shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden z-10 my-8 animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Top Gold Accent Ribbon */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-muted)] to-[var(--color-accent)]" />

        {/* Modal Header */}
        <div className="relative px-6 sm:px-8 pt-8 pb-6 border-b border-[var(--color-border)]/60 text-center">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="p-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-gold)]/60 text-[var(--color-accent)] shadow-xs">
              <LotusIcon size={28} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-accent)] font-semibold">
              Bespoke Concierge Service
            </span>
            <h2
              id="appointment-modal-title"
              className="font-[family-name:var(--font-heading-family)] text-2xl sm:text-3xl text-[var(--color-primary)] font-medium tracking-wide"
            >
              Book a Private Consultation
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] max-w-md mx-auto leading-relaxed">
              Experience the timeless beauty of handloom sarees with personalized styling at our Chaitanyapuri flagship boutique.
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="px-6 sm:px-8 py-6 space-y-6 max-h-[65vh] overflow-y-auto">
          {/* Step 1: Select Consultation Type */}
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-text-primary)] mb-3">
              1. Select Your Curation Experience
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONSULTATION_TYPES.map((service) => {
                const Icon = service.icon;
                const isSelected = selectedService === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedService(service.id)}
                    className={`flex items-start gap-3 p-3.5 rounded-[var(--radius-md)] border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[var(--color-surface)] border-[var(--color-accent)] shadow-sm ring-1 ring-[var(--color-accent)]"
                        : "bg-[var(--color-surface-card)] border-[var(--color-border)] hover:border-[var(--color-border-gold)] hover:bg-[var(--color-surface)]/50"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-[var(--color-primary)] text-[var(--color-accent)]"
                          : "bg-[var(--color-surface)] text-[var(--color-text-muted)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h4
                        className={`text-xs font-semibold tracking-wide ${
                          isSelected
                            ? "text-[var(--color-primary)]"
                            : "text-[var(--color-text-primary)]"
                        }`}
                      >
                        {service.title}
                      </h4>
                      <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-2 mt-0.5 font-light leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Preferred Time & Day */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-text-primary)] mb-2.5">
                2. Preferred Day
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Today", "Tomorrow", "This Weekend"].map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDate(day)}
                    className={`py-2 px-2 text-center text-xs font-medium rounded-[var(--radius-sm)] border transition-colors cursor-pointer ${
                      selectedDate === day
                        ? "bg-[var(--color-primary)] text-[var(--color-primary-fg)] border-[var(--color-primary)] shadow-xs font-semibold"
                        : "bg-[var(--color-surface)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-border-gold)]"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-[var(--color-text-primary)] mb-2.5 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                <span>3. Preferred Time Slot</span>
              </label>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                className="w-full h-10 px-3 text-xs bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-sm)] text-[var(--color-text-primary)] focus:outline-hidden focus:ring-2 focus:ring-[var(--color-accent)] font-medium"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Boutique Location Highlight Card */}
          <div className="p-3.5 rounded-[var(--radius-md)] bg-[var(--color-surface)] border border-[var(--color-border-gold)]/40 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[var(--color-text-primary)]">
                  Swarna Handloom Sarees Flagship
                </p>
                <p className="text-[11px] text-[var(--color-text-secondary)] font-light">
                  Chaitanyapuri, Opp. Viceroys Fast Food, Hyderabad
                </p>
              </div>
            </div>
            {tenant.location.googleMapsUrl && (
              <a
                href={tenant.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent)] hover:underline flex items-center gap-1 shrink-0 text-[11px] font-medium"
              >
                <span>Directions</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-6 sm:px-8 py-5 bg-[var(--color-surface)] border-t border-[var(--color-border)]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-[var(--color-text-muted)] text-center sm:text-left">
            <span>Direct WhatsApp Concierge • Instant Confirmation</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`tel:${cleanPhone}`}
              className="flex-1 sm:flex-none"
            >
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 border-[var(--color-border-gold)] text-[var(--color-primary)]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                <span>Call Now</span>
              </Button>
            </a>

            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none"
            >
              <Button
                variant="gold"
                size="sm"
                className="w-full gap-2 shadow-md hover:shadow-lg"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Confirm on WhatsApp</span>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
