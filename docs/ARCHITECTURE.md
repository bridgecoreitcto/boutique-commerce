# Bridgecore Boutique Commerce - System Architecture Documentation

This document provides a comprehensive technical breakdown of the multi-tenant architecture powering **Bridgecore Boutique Commerce**.

---

## 1. Architectural Philosophy: The Decoupled Quadrant

Bridgecore Boutique Commerce decouples digital commerce into four orthogonal layers:

```
                  ┌──────────────────────┐
                  │    TENANT IDENTITY   │
                  │    (Tenant Record)   │
                  └──────────┬───────────┘
                             │
            ┌────────────────┼────────────────┐
            ▼                ▼                ▼
  ┌──────────────────┐┌─────────────┐┌─────────────────┐
  │     TEMPLATE     ││    THEME    ││   MULTILINGUAL  │
  │ Composition Plan ││ Color Tokens││ Translation Map │
  └──────────────────┘└─────────────┘└─────────────────┘
```

### 1.1 Tenant Isolation
- Every entity (branding, contact, locations, sections, translations, products, categories) references a `tenant_id` foreign key.
- The `TenantService` queries tenant metadata by domain (e.g. `swarna.com` → `swarna`) or development fallback (`DEFAULT_DEV_TENANT=swarna`).
- Code components **never** check `if (tenant.slug === "swarna")`. All styling and composition are purely driven by the active tenant's assigned `template`, `theme`, and content keys.

### 1.2 Multi-Template Engine
- A template (e.g., `luxury-editorial`) defines the set of supported sections and their initial composition.
- Templates compose modular, reusable UI components (`<EditorialHero />`, `<BrandStorySection />`, `<CollectionPreviewSection />`, `<StoreExperienceSection />`, `<InstagramShowcaseSection />`, `<ContactCtaSection />`).
- Future templates (`modern-minimal`, `heritage-classic`) can reuse the same design system components in different visual arrangements without rewriting business logic.

### 1.3 Multi-Theme Dynamic CSS Custom Properties
- Themes define color palettes, typography rules, font weights, and border radii.
- The active theme is serialized into dynamic CSS variables injected on the public layout wrapper:
  ```css
  --color-primary: #5B1424;
  --color-accent: #C5A059;
  --color-background: #FDFBF7;
  --color-surface: #F7F2E9;
  --font-heading-family: var(--font-playfair), Georgia, serif;
  ```
- This guarantees zero layout shift, ultra-fast rendering, and native CSS variable cascading.

### 1.4 Multilingual Translation Model
- Avoids rigid multi-column schema anti-patterns (such as `title_en`, `title_hi`, `title_te`).
- Uses normalized `content_translations` records:
  ```sql
  (tenant_id, content_key, language_code, value)
  ```
- Automated fallback waterfall:
  1. Check if translation exists for `requested_language`.
  2. Fall back to `tenant.default_language` (e.g. `en`).
  3. Fall back to the raw `content_key` string.

---

## 2. Request Lifecycle & Routing

```
Incoming Request (e.g. swarna.com/te/collection)
       │
       ▼
Next.js Middleware (`src/middleware.ts`)
  ├── Refreshes Supabase session
  ├── Detects missing locale (redirects `/` to `/en`)
  └── Injects tenant identification headers
       │
       ▼
Public Layout (`src/app/(public)/[locale]/layout.tsx`)
  ├── Resolves Tenant (`resolveTenant()`)
  ├── Loads Theme & Injects CSS Variables
  ├── Loads UI Dictionary & Content Translations
  └── Wraps with `<TenantProvider>` & renders `<Header />` / `<Footer />`
       │
       ▼
Page Renderer (`src/app/(public)/[locale]/page.tsx`)
  ├── Resolves Template (`getTemplate(tenant.template)`)
  └── Renders Template Component with active sections and localized content
```

---

## 3. Database Schema & RLS Model

The database is built on PostgreSQL inside Supabase:
- **`tenants`**: Core tenant definition, slug, domain, template, theme, default language.
- **`tenant_branding`**: Logo, hero images, story images, brand tagline.
- **`tenant_contact`**: Phone, WhatsApp concierge message, Instagram, email.
- **`tenant_locations`**: Flagship store address, opening hours, Google Maps coordinates and embed URL.
- **`tenant_languages`**: Enabled Indic/world languages per tenant.
- **`homepage_sections`**: Section visibility and ordering.
- **`content_translations`**: Key-value multilingual content store.
- **`categories` & `products`**: Catalog management scoped to tenant.
- **`admin_users`**: Role-based access control linking Supabase `auth.users` to a specific `tenant_id`.

---

## 4. Controlled Admin Architecture

Phase 1 provides controlled configuration without the fragility of free-form drag-and-drop builders:
1. **Website Management (`/admin/website`)**: Toggle section visibility and view order.
2. **Branding Management (`/admin/branding`)**: Modify brand identity tokens and imagery.
3. **Appearance Management (`/admin/appearance`)**: Switch between themes (`swarna-gold`, `emerald-gold`) with visual swatch previews.
4. **Languages Management (`/admin/languages`)**: Toggle enabled regional languages and set default language.
5. **Store Management (`/admin/store`)**: Manage boutique location, hours, and WhatsApp concierge numbers.
