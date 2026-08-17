-- ==============================================================================
-- Bridgecore Boutique Commerce - Multi-Tenant PostgreSQL Schema
-- Database schema for multi-tenant luxury boutique e-commerce
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TENANTS TABLE
CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(64) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(255) UNIQUE NOT NULL,
    custom_domain VARCHAR(255) UNIQUE,
    template VARCHAR(64) NOT NULL DEFAULT 'luxury-editorial',
    theme VARCHAR(64) NOT NULL DEFAULT 'swarna-gold',
    default_language VARCHAR(10) NOT NULL DEFAULT 'en',
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'maintenance')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. TENANT BRANDING TABLE
CREATE TABLE IF NOT EXISTS tenant_branding (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE UNIQUE,
    brand_name VARCHAR(255) NOT NULL,
    tagline TEXT,
    logo_url TEXT,
    logo_alt VARCHAR(255),
    favicon_url TEXT,
    editorial_hero_image TEXT,
    brand_story_image TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. TENANT CONTACT TABLE
CREATE TABLE IF NOT EXISTS tenant_contact (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE UNIQUE,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    whatsapp_number VARCHAR(50) NOT NULL,
    whatsapp_message TEXT,
    instagram_handle VARCHAR(100),
    instagram_url TEXT,
    facebook_url TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. TENANT LOCATIONS TABLE
CREATE TABLE IF NOT EXISTS tenant_locations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    store_name VARCHAR(255) NOT NULL,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'India',
    google_maps_url TEXT,
    google_maps_embed_url TEXT,
    opening_hours JSONB DEFAULT '{"weekdays": "10:30 AM - 8:30 PM", "weekends": "11:00 AM - 9:00 PM"}'::jsonb,
    is_primary BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. TENANT LANGUAGES TABLE (Data-driven language enablement)
CREATE TABLE IF NOT EXISTS tenant_languages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    language_code VARCHAR(10) NOT NULL,
    is_default BOOLEAN DEFAULT false,
    enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (tenant_id, language_code)
);

-- 6. HOMEPAGE SECTIONS CONFIGURATION
CREATE TABLE IF NOT EXISTS homepage_sections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    section_id VARCHAR(64) NOT NULL,
    section_type VARCHAR(64) NOT NULL,
    name VARCHAR(255) NOT NULL,
    enabled BOOLEAN DEFAULT true,
    display_order INT NOT NULL DEFAULT 1,
    config JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (tenant_id, section_id)
);

-- 7. CONTENT TRANSLATIONS TABLE (Scalable Key-Value Multilingual Content)
CREATE TABLE IF NOT EXISTS content_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    content_key VARCHAR(128) NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    value TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (tenant_id, content_key, language_code)
);

-- 8. PRODUCT CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    slug VARCHAR(128) NOT NULL,
    display_order INT DEFAULT 1,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (tenant_id, slug)
);

-- 9. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    sku VARCHAR(64),
    price NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) NOT NULL DEFAULT 'INR',
    is_featured BOOLEAN DEFAULT false,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'draft', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. PRODUCT IMAGES TABLE
CREATE TABLE IF NOT EXISTS product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    display_order INT DEFAULT 1,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. ADMIN USERS & ROLES
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    auth_user_id UUID NOT NULL UNIQUE, -- links to Supabase auth.users
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    role VARCHAR(32) NOT NULL DEFAULT 'tenant_admin' CHECK (role IN ('super_admin', 'tenant_admin', 'tenant_editor')),
    full_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_branding ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_contact ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ ACCESS FOR ACTIVE TENANTS
CREATE POLICY "Public read active tenants" ON tenants FOR SELECT USING (status = 'active');
CREATE POLICY "Public read tenant branding" ON tenant_branding FOR SELECT USING (true);
CREATE POLICY "Public read tenant contact" ON tenant_contact FOR SELECT USING (true);
CREATE POLICY "Public read tenant locations" ON tenant_locations FOR SELECT USING (true);
CREATE POLICY "Public read tenant languages" ON tenant_languages FOR SELECT USING (enabled = true);
CREATE POLICY "Public read homepage sections" ON homepage_sections FOR SELECT USING (enabled = true);
CREATE POLICY "Public read content translations" ON content_translations FOR SELECT USING (true);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (status = 'active');
CREATE POLICY "Public read product images" ON product_images FOR SELECT USING (true);

-- ADMIN ISOLATED ACCESS (TENANT SCOPED)
CREATE POLICY "Tenant admin manage own tenant" ON tenants FOR ALL
USING (id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage branding" ON tenant_branding FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage contact" ON tenant_contact FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage locations" ON tenant_locations FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage languages" ON tenant_languages FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage homepage sections" ON homepage_sections FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage content translations" ON content_translations FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Tenant admin manage products" ON products FOR ALL
USING (tenant_id IN (SELECT tenant_id FROM admin_users WHERE auth_user_id = auth.uid()));
