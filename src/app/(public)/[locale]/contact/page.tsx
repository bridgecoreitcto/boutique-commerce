import React from "react";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { I18nService } from "@/i18n/i18n.service";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Heading } from "@/components/common/Heading";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { Textarea } from "@/components/common/Textarea";

export async function generateMetadata() {
  return {
    title: "Concierge & Private Inquiries",
    description: "Contact our bridal concierge for private consultations, custom handloom orders, and boutique visits.",
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tenant = await resolveTenant();
  await I18nService.getFullTranslations(
    tenant.id,
    locale,
    tenant.defaultLanguage
  );

  const whatsappUrl = `https://wa.me/${tenant.contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    tenant.contact.whatsappMessage || "Hello, I would like to inquire about your collections."
  )}`;

  return (
    <div className="w-full">
      {/* Header */}
      <Section variant="surface" padding="lg" className="border-b border-[var(--color-border)] text-center">
        <Container size="md" className="space-y-4">
          <Badge variant="gold">Bespoke Concierge</Badge>
          <Heading as="h1" size="display" className="text-[var(--color-primary)]">
            Contact Our Atelier
          </Heading>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-light max-w-xl mx-auto leading-relaxed">
            Our bridal curators are delighted to assist with custom orders, bridal trousseau styling, and salon reservations.
          </p>
        </Container>
      </Section>

      {/* Main Grid */}
      <Section variant="default" padding="xl">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Direct Connect Options */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]">
                Direct Channels
              </span>
              <Heading as="h2" size="h2" className="text-[var(--color-primary)]">
                Immediate Assistance
              </Heading>

              <div className="space-y-4 pt-2">
                <Card variant="gold" className="p-5 bg-[var(--color-surface)] flex items-start gap-4">
                  <div className="p-3 rounded-full bg-[#25D366]/10 text-[#25D366] shrink-0">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--color-primary)]">
                      WhatsApp Concierge
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Instant response for bridal consultations & video walkthroughs.
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block pt-1 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                    >
                      Start Conversation →
                    </a>
                  </div>
                </Card>

                <Card variant="gold" className="p-5 bg-[var(--color-surface)] flex items-start gap-4">
                  <div className="p-3 rounded-full bg-[var(--color-surface)] text-[var(--color-accent)] shrink-0 border border-[var(--color-border-gold)]/60">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--color-primary)]">
                      Boutique Telephone
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Speak directly with our store manager.
                    </p>
                    <a
                      href={`tel:${tenant.contact.phone.replace(/[^0-9+]/g, "")}`}
                      className="inline-block pt-1 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                    >
                      {tenant.contact.phone} →
                    </a>
                  </div>
                </Card>

                <Card variant="gold" className="p-5 bg-[var(--color-surface)] flex items-start gap-4">
                  <div className="p-3 rounded-full bg-[var(--color-surface)] text-[var(--color-accent)] shrink-0 border border-[var(--color-border-gold)]/60">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--color-primary)]">
                      Email Concierge
                    </h4>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      For corporate inquiries, global exports, and press.
                    </p>
                    <a
                      href={`mailto:${tenant.contact.email}`}
                      className="inline-block pt-1 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                    >
                      {tenant.contact.email} →
                    </a>
                  </div>
                </Card>
              </div>
            </div>

            {/* Inquiries Form */}
            <div className="lg:col-span-7">
              <Card variant="gold" className="p-8 sm:p-10 bg-[var(--color-surface)] text-left space-y-6">
                <div>
                  <h3 className="font-[family-name:var(--font-heading-family)] text-2xl text-[var(--color-primary)]">
                    Schedule a Consultation
                  </h3>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                    Please provide your preferences and our senior draper will connect with you.
                  </p>
                </div>

                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Your Name" placeholder="e.g. Ananya Rao" required />
                    <Input label="Phone / WhatsApp" placeholder="e.g. +91 98765 43210" required />
                  </div>
                  <Input label="Email Address" type="email" placeholder="e.g. ananya@example.com" required />
                  <Input label="Occasion / Date" placeholder="e.g. Wedding, November 2026" />
                  <Textarea
                    label="Artisanal Preferences / Inquiries"
                    rows={4}
                    placeholder="Tell us about your preferred weave (e.g., Crimson Kanjeevaram with Real Zari, pastel Organza, etc.)..."
                  />

                  <Button variant="gold" size="lg" className="w-full">
                    Send Inquiry
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
