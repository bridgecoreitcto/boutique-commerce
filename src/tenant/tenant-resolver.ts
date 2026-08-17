import { headers } from "next/headers";
import { TenantConfig } from "./types";
import { TenantService } from "./tenant.service";

/**
 * Resolves the active tenant on the server for the incoming request.
 * Checks:
 * 1. x-tenant-override header (if set by proxy/middleware)
 * 2. Host header (domain matching e.g. swarna.com or tenant.boutiquecommerce.com)
 * 3. Default dev fallback (swarna)
 */
export async function resolveTenant(): Promise<TenantConfig> {
  try {
    const headersList = await headers();
    const customHeader = headersList.get("x-tenant-slug");
    if (customHeader) {
      const tenant = await TenantService.getTenantBySlug(customHeader);
      if (tenant) return tenant;
    }

    const host = headersList.get("host") || "";
    const tenant = await TenantService.getTenantByDomain(host);
    if (tenant) return tenant;
  } catch {
    // If headers() is unavailable (e.g. during static build or client hydration)
  }

  return TenantService.getDefaultTenant();
}
