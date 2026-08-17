# Bridgecore Boutique Commerce (`bridgecore-boutique`)

> **Bridgecore Boutique Commerce** is an enterprise-grade, multi-tenant e-commerce and digital storefront platform engineered specifically for luxury saree houses, haute couture ateliers, and artisanal retail brands.

Developed by **Bridgecore IT**.

---

## 🏛️ Core Architectural Concepts

The platform is designed around four decoupled abstractions:

```
┌─────────────────────────────────────────────────────────────┐
│                       TENANT                                │
│       (e.g., Swarna, Aura Silks, Heritage Handlooms)        │
└──────────────┬──────────────┬──────────────┬────────────────┘
               │              │              │
               ▼              ▼              ▼
     ┌─────────────┐   ┌─────────────┐   ┌────────────────────┐
     │  TEMPLATE   │   │    THEME    │   │      LANGUAGE      │
     │ Composition │   │   Aesthetic │   │  Regional Content  │
     │  • luxury-  │   │  • swarna-  │   │  • en (English)    │
     │    editorial│   │    gold     │   │  • hi (Hindi)      │
     │  • modern-  │   │  • emerald- │   │  • te (Telugu)     │
     │    minimal  │   │    gold     │   │  • extensible...   │
     └─────────────┘   └─────────────┘   └────────────────────┘
```

1. **TENANT (`src/tenant/`)**:
   - Encapsulates tenant identity, domains, contact details, physical boutique locations, and configuration.
   - Decoupled from application logic. Adding new retail clients (Store B, Store C) requires zero application code duplication.
   - Isolated domain-based resolution (`swarna.com` → `swarna`, `aurasilks.com` → `store-b`) with seamless local development fallbacks.

2. **TEMPLATE (`src/templates/`)**:
   - Governs page composition, section order, and layout orchestration.
   - Initial Launch Template: `luxury-editorial` (Editorial Hero, Brand Story, Values, Collection Lookbook, Store Experience, Instagram Grid, Private Concierge CTA, Footer).
   - Reusable across tenants without hardcoded copy.

3. **THEME (`src/themes/`)**:
   - Manages visual design tokens injected via dynamic CSS custom properties.
   - Initial Theme: `swarna-gold` (Opulent deep royal maroon `#5B1424`, antique gold `#C5A059`, warm ivory `#FDFBF7`, serif headings).
   - Multi-Theme Ready: Includes `emerald-gold` for secondary tenants.

4. **LANGUAGE & i18n (`src/i18n/`, `src/services/content.service.ts`)**:
   - Multilingual content model: `(tenant_id, content_key, language_code, value)`.
   - Data/configuration driven language catalog (English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi) without requiring schema changes.
   - Dynamic locale routes (`/`, `/hi/`, `/te/`) with automated fallback to the tenant default language.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router, Server Components) |
| **Runtime / UI** | React 19, TypeScript (Strict Mode) |
| **Styling** | Tailwind CSS 4 (`@tailwindcss/postcss`) + Dynamic CSS Variables |
| **Backend & DB** | Supabase (`@supabase/ssr`, `@supabase/supabase-js`, PostgreSQL with RLS) |
| **Validation & Forms** | Zod, React Hook Form |
| **UI Components** | Lucide React, Framer Motion, Sonner |
| **Code Quality** | ESLint 9, Prettier |

---

## 📁 Project Directory Structure

```
bridgecore-boutique/
├── supabase/
│   └── schema.sql                 # Multi-tenant PostgreSQL DDL with Row Level Security (RLS)
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   └── [locale]/          # Multilingual public routes (/en, /hi, /te)
│   │   │       ├── layout.tsx     # Dynamic tenant theme & header/footer injection
│   │   │       ├── page.tsx       # Template-driven Homepage
│   │   │       ├── about/         # Heritage & weaver guilds
│   │   │       ├── collection/    # Lookbook & bridal creations
│   │   │       ├── visit-us/      # Flagship store sanctuary & Google Maps
│   │   │       └── contact/       # Private concierge & WhatsApp styling
│   │   ├── admin/
│   │   │   ├── login/             # Merchant authentication
│   │   │   └── (dashboard)/       # Controlled tenant administration
│   │   │       ├── page.tsx       # Dashboard overview & metrics
│   │   │       ├── website/       # Section visibility & ordering
│   │   │       ├── branding/      # Brand identity & photography
│   │   │       ├── appearance/    # Theme selection & color swatches
│   │   │       ├── languages/     # Regional language toggles & defaults
│   │   │       └── store/         # Boutique address, hours & WhatsApp
│   │   ├── api/
│   │   │   └── health/            # Platform healthcheck endpoint
│   │   ├── globals.css            # Tailwind 4 base and theme CSS variables
│   │   ├── layout.tsx             # Root layout with fonts & Sonner toast provider
│   │   ├── robots.ts              # Search engine crawler rules
│   │   └── sitemap.ts             # Dynamic multilingual sitemap generator
│   │
│   ├── components/
│   │   ├── common/                # Design system (Button, Heading, Card, Container, etc.)
│   │   ├── navigation/            # Luxury Header, Footer, LanguageSwitcher
│   │   ├── hero/                  # Editorial Hero Banner
│   │   ├── brand/                 # BrandStory, BrandValues, InstagramShowcase
│   │   ├── collection/            # Collection Lookbook previews
│   │   ├── store/                 # StoreExperience & directions
│   │   ├── contact/               # Contact CTA & Concierge forms
│   │   └── admin/                 # Admin sidebar, header, and components
│   │
│   ├── tenant/                    # Multi-tenant engine
│   │   ├── types.ts               # TenantConfig, TenantBranding, TenantContact, Location
│   │   ├── tenant.service.ts      # Tenant resolution & caching service
│   │   ├── tenant-resolver.ts     # Server host/domain request resolver
│   │   └── tenant.context.tsx     # Client React context provider (`useTenant`)
│   │
│   ├── themes/                    # Visual theme engine
│   │   ├── types.ts               # ThemeColors, ThemeTypography, ThemeConfig
│   │   ├── swarna/theme.ts        # Swarna royal gold & burgundy luxury theme
│   │   ├── emerald/theme.ts       # Emerald silk theme (Store B)
│   │   └── index.ts               # Theme registry & CSS variables generator
│   │
│   ├── templates/                 # Layout composition engine
│   │   ├── types.ts               # TemplateDefinition, TemplateSectionConfig
│   │   ├── luxury-editorial/      # Luxury editorial homepage composition
│   │   └── index.ts               # Template registry
│   │
│   ├── i18n/                      # Multilingual translation engine
│   │   ├── config.ts              # Global Indic/world language catalog
│   │   ├── types.ts               # LanguageConfig, TranslationDictionary
│   │   ├── i18n.service.ts        # Translation loader & fallback handler
│   │   └── locales/               # UI dictionaries (en, hi, te)
│   │
│   ├── services/
│   │   └── content.service.ts     # Multilingual key-value business content store
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts          # Browser Supabase SSR client
│   │   │   ├── server.ts          # Server Supabase SSR client with cookies
│   │   │   └── middleware.ts      # Session refresher
│   │   └── utils.ts               # Class merging & formatters
│   │
│   ├── config/
│   │   ├── constants.ts           # Global platform constants
│   │   ├── registries.ts          # Master barrel export of all registries
│   │   └── tenants.mock.ts        # Development seed data for Swarna and Store B
│   │
│   └── middleware.ts              # Next.js route & locale redirection middleware
│
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## 🚀 Getting Started & Local Development

### 1. Prerequisites
- Node.js 18.18+ or 20+ / 22+
- npm 9+

### 2. Environment Setup
Copy the sample environment file:
```bash
cp .env.example .env.local
```

Configure `.env.local`:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
DEFAULT_DEV_TENANT=swarna
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

Visit:
- **Public Storefront (Default / English)**: `http://localhost:3000/en`
- **Telugu Storefront**: `http://localhost:3000/te`
- **Hindi Storefront**: `http://localhost:3000/hi`
- **Admin Login Portal**: `http://localhost:3000/admin/login`
- **Admin Dashboard**: `http://localhost:3000/admin`

---

## ⚙️ Development Commands

```bash
# Start Next.js development server
npm run dev

# Run TypeScript typecheck & production build
npm run build

# Start production server
npm run start

# Run ESLint validation
npm run lint

# Format codebase with Prettier
npm run format
```

---

## 🔒 Security & Tenant Isolation

- **Row Level Security (RLS)**: PostgreSQL policies isolate tenant data at the database layer. Tenant admins can only query and mutate records scoped to their `tenant_id`.
- **Public Read Access**: Anonymous storefront visitors can only read active tenant records, published lookbooks, and active translations.
- **SSR Client Separation**: Server actions and server components strictly use server-only Supabase clients; service-role keys are never bundled into client-side code.

---

## 📄 License & Ownership
Copyright © 2026 **Bridgecore IT**. All rights reserved.
