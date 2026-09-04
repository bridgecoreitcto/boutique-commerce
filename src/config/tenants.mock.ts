import { TenantConfig } from "@/tenant/types";

/**
 * Mock/Seed Tenants for Sprint 0 and local development.
 * In production, these are retrieved from Supabase with Redis/Edge caching.
 */
export const MOCK_TENANTS: Record<string, TenantConfig> = {
  swarna: {
    id: "tenant-swarna-001",
    slug: "swarna",
    name: "Swarna Exclusive Handloom Sarees",
    domain: "swarna.boutiquecommerce.com",
    customDomain: "swarna.com",
    template: "luxury-editorial",
    theme: "swarna-gold",
    defaultLanguage: "en",
    enabledLanguages: ["en", "hi", "te"],
    status: "active",
    branding: {
      brandName: "Swarna",
      tagline: "Pure Indian & Handloom Sarees",
      logoAlt: "Swarna - Pure Indian & Handloom Sarees",
      editorialHeroImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85",
      brandStoryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=85",
    },
    contact: {
      email: "concierge@swarnasarees.com",
      phone: "+91 93812 65939",
      whatsappNumber: "+919381265939",
      whatsappMessage: "Hello Swarna, I would like to inquire about your Kanjeevaram and handloom saree collections.",
      instagramHandle: "@swarnasarees_official",
      instagramUrl: "https://instagram.com/swarnasarees_official",
      facebookUrl: "https://facebook.com/swarnasarees.official",
    },
    location: {
      storeName: "Swarna Exclusive Handloom Sarees",
      addressLine1: "H.no.1-7-325, Chaitanyapuri",
      addressLine2: "Opp. Viceroys Fast Food Center",
      city: "Hyderabad",
      state: "Telangana",
      postalCode: "500060",
      country: "India",
      googleMapsUrl: "https://maps.google.com/?q=Chaitanyapuri+Hyderabad+500060",
      googleMapsEmbedUrl: "https://maps.google.com/maps?q=Chaitanyapuri%20Hyderabad%20500060&t=&z=15&ie=UTF8&iwloc=&output=embed",
      openingHours: {
        weekdays: "10:30 AM – 9:00 PM",
        weekends: "10:30 AM – 9:30 PM",
      },
    },
  },
  "store-b": {
    id: "tenant-storeb-002",
    slug: "store-b",
    name: "Aura Silk Atelier",
    domain: "aura.boutiquecommerce.com",
    customDomain: "aurasilks.com",
    template: "luxury-editorial",
    theme: "emerald-gold",
    defaultLanguage: "en",
    enabledLanguages: ["en", "te"],
    status: "active",
    branding: {
      brandName: "Aura Silks",
      tagline: "Contemporary Heritage Silks & Handcrafted Weaves",
      logoAlt: "Aura Silk Atelier",
      editorialHeroImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1600&q=85",
      brandStoryImage: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1200&q=85",
    },
    contact: {
      email: "contact@aurasilks.com",
      phone: "+91 93812 65939",
      whatsappNumber: "+919381265939",
      whatsappMessage: "Hello Aura Silks, I would like to book a private shopping appointment.",
      instagramHandle: "@aurasilkatelier",
      instagramUrl: "https://instagram.com/aurasilkatelier",
    },
    location: {
      storeName: "Aura Silks Atelier",
      addressLine1: "Indiranagar 100ft Road",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560038",
      country: "India",
      googleMapsUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
      openingHours: {
        weekdays: "11:00 AM – 8:00 PM",
        weekends: "11:00 AM – 8:30 PM",
      },
    },
  },
};
