import React from "react";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { TenantConfig } from "@/tenant/types";
import { TranslationDictionary } from "@/i18n/types";
import { Section } from "@/components/common/Section";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";

export function StoreExperienceSection({
  tenant,
  translations,
}: {
  tenant: TenantConfig;
  locale?: string;
  translations: { ui: TranslationDictionary; content: Record<string, string> };
}) {
  const { content, ui } = translations;

  const title = content["store.title"] || "Experience the Sanctuary of Silk";
  const description =
    content["store.description"] ||
    "Step into our boutique for a private, personalized styling session with our master sari draper.";

  return (
    <Section variant="default" padding="xl" className="border-t border-[var(--color-border)]">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Info Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            <Badge variant="gold">
              {ui["sections.store.badge"] || "Experience The Store"}
            </Badge>

            <Heading as="h2" size="h1" className="text-[var(--color-primary)]">
              {title}
            </Heading>

            <div className="space-y-4">
              <p className="font-serif italic text-lg sm:text-xl text-[var(--color-accent)] font-normal">
                &ldquo;Experience the timeless beauty of handloom.&rdquo;
              </p>
              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-light leading-relaxed">
                {description}
              </p>
            </div>

            {/* Dark Burgundy Location Card (from artwork) */}
            <div className="p-5 rounded-[var(--radius-sm)] bg-[var(--color-secondary)] text-white border border-[var(--color-border-gold)]/60 shadow-lg space-y-3">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-full bg-white/10 text-[var(--color-accent)] shrink-0 border border-[var(--color-border-gold)]/40">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                    {tenant.location.storeName}
                  </h4>
                  <p className="text-xs text-white/90 mt-1 leading-relaxed font-light">
                    {tenant.location.addressLine1}
                    {tenant.location.addressLine2 && `, ${tenant.location.addressLine2}`}
                    <br />
                    {tenant.location.city}, {tenant.location.state} – {tenant.location.postalCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-full bg-[var(--color-surface)] text-[var(--color-accent)] shrink-0 border border-[var(--color-border-gold)]/50">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    {ui["common.openingHours"] || "Boutique Hours"}
                  </h4>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                    Mon – Sat: {tenant.location.openingHours.weekdays}
                    <br />
                    Sunday: {tenant.location.openingHours.weekends}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-full bg-[var(--color-surface)] text-[var(--color-accent)] shrink-0 border border-[var(--color-border-gold)]/50">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    {ui["common.phone"] || "Direct Line"}
                  </h4>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                    {tenant.contact.phone}
                  </p>
                </div>
              </div>
            </div>

            <p className="font-serif italic text-xs sm:text-sm text-[var(--color-primary)] pt-1">
              Visit us, explore our collection and be a part of our new beginning.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-4">
              {tenant.location.googleMapsUrl && (
                <a
                  href={tenant.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="gold" size="md" className="gap-2">
                    <Navigation className="h-4 w-4" />
                    <span>{ui["common.directions"] || "Get Directions"}</span>
                  </Button>
                </a>
              )}

              <a
                href={`https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Hello ${tenant.branding.brandName}, I would like to schedule a private store visit.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="md" className="gap-2 border-[var(--color-border-gold)]">
                  <span className="text-[#25D366]">WhatsApp</span>
                  <span>{ui["common.inquireNow"] || "Inquire"}</span>
                </Button>
              </a>

              <a href={`tel:${tenant.contact.phone.replace(/[^0-9+]/g, "")}`}>
                <Button variant="outline" size="md" className="gap-2">
                  <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>{ui["common.callNow"] || "Call Store"}</span>
                </Button>
              </a>
            </div>
          </div>

          {/* Right Map / Interactive Visual Card */}
          <div className="lg:col-span-6">
            <Card variant="gold" className="overflow-hidden p-2.5 bg-[var(--color-surface)] border border-[var(--color-border-gold)]/50 shadow-lg">
              <div className="relative w-full h-[380px] sm:h-[440px] rounded-[var(--radius-sm)] overflow-hidden bg-neutral-100">
                {tenant.location.googleMapsEmbedUrl ? (
                  <iframe
                    title={`${tenant.branding.brandName} Location Map`}
                    src={tenant.location.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3 bg-[var(--color-surface)]">
                    <MapPin className="h-10 w-10 text-[var(--color-accent)]" />
                    <h4 className="font-serif text-lg text-[var(--color-primary)]">
                      {tenant.location.storeName}
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)] max-w-sm">
                      {tenant.location.addressLine1}, {tenant.location.city}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
