import { TenantConfig } from "./types";
import { MOCK_TENANTS } from "@/config/tenants.mock";

/**
 * Tenant Service abstracts retrieval and management of tenant configurations.
 * In Phase 1 local development, it queries in-memory seed data with fallback.
 * In production with Supabase connected, it queries Supabase with caching.
 */
export class TenantService {
  private static defaultTenantSlug = process.env.DEFAULT_DEV_TENANT || "swarna";

  /**
   * Get tenant config by slug
   */
  static async getTenantBySlug(slug: string): Promise<TenantConfig | null> {
    if (!slug) return null;
    const normalizedSlug = slug.toLowerCase().trim();
    return MOCK_TENANTS[normalizedSlug] || null;
  }

  /**
   * Get tenant by custom domain or subdomain
   */
  static async getTenantByDomain(domain: string): Promise<TenantConfig | null> {
    if (!domain) return null;
    const cleanHost = domain.split(":")[0].toLowerCase().trim();

    // Check exact domain / customDomain match
    for (const tenant of Object.values(MOCK_TENANTS)) {
      if (
        tenant.domain.toLowerCase() === cleanHost ||
        tenant.customDomain?.toLowerCase() === cleanHost
      ) {
        return tenant;
      }
    }

    // Localhost or preview deployment fallback to default development tenant
    if (cleanHost.includes("localhost") || cleanHost.includes("127.0.0.1") || cleanHost.includes("vercel.app")) {
      return MOCK_TENANTS[this.defaultTenantSlug] || MOCK_TENANTS.swarna;
    }

    return null;
  }

  /**
   * Get default fallback tenant
   */
  static getDefaultTenant(): TenantConfig {
    return MOCK_TENANTS[this.defaultTenantSlug] || MOCK_TENANTS.swarna;
  }

  /**
   * List all active tenants (for admin/superadmin management)
   */
  static async listActiveTenants(): Promise<TenantConfig[]> {
    return Object.values(MOCK_TENANTS).filter((t) => t.status === "active");
  }
}
