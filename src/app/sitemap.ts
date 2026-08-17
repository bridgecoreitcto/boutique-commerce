import { MetadataRoute } from "next";
import { resolveTenant } from "@/tenant/tenant-resolver";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tenant = await resolveTenant();
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || `https://${tenant.domain}`;
  const routes = ["", "/about", "/collection", "/visit-us", "/contact"];

  const entries: MetadataRoute.Sitemap = [];

  for (const lang of tenant.enabledLanguages) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${lang}${route}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }
  }

  return entries;
}
