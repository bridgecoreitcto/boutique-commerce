import React from "react";
import Link from "next/link";
import {
  Globe,
  Palette,
  Sparkles,
  Store,
  Languages,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";

export default async function AdminDashboardPage() {
  const tenant = await resolveTenant();

  const quickStats = [
    { label: "Active Tenant", value: tenant.name, desc: `Slug: ${tenant.slug}` },
    { label: "Active Template", value: tenant.template, desc: "Luxury Editorial" },
    { label: "Active Theme", value: tenant.theme, desc: "Royal Gold & Burgundy" },
    { label: "Languages Enabled", value: `${tenant.enabledLanguages.length} Active`, desc: tenant.enabledLanguages.join(", ").toUpperCase() },
  ];

  const adminModules = [
    {
      title: "Homepage & Section Visibility",
      description: "Manage hero titles, section ordering, and toggle visibility of editorial sections.",
      href: "/admin/website",
      icon: Globe,
      status: "Configured",
    },
    {
      title: "Branding & Media",
      description: "Update brand name, editorial hero images, artisanal story photography, and logos.",
      href: "/admin/branding",
      icon: Sparkles,
      status: "Configured",
    },
    {
      title: "Theme & Visual Styling",
      description: "Choose active color palettes, font pairings, border radius, and luxury styling.",
      href: "/admin/appearance",
      icon: Palette,
      status: "Active",
    },
    {
      title: "Languages & Regional i18n",
      description: "Enable Indic languages (Telugu, Hindi, Tamil, etc.) and configure default translation fallbacks.",
      href: "/admin/languages",
      icon: Languages,
      status: "3 Enabled",
    },
    {
      title: "Store Location & Concierge",
      description: "Configure boutique address, WhatsApp concierge numbers, opening hours, and Google Maps embed.",
      href: "/admin/store",
      icon: Store,
      status: "Live",
    },
  ];

  return (
    <>
      <AdminHeader title="Platform Dashboard Overview" />

      <main className="p-8 space-y-8 max-w-7xl">
        {/* Welcome Banner */}
        <div className="p-6 sm:p-8 rounded-xl bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 text-white shadow-lg border border-neutral-700 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="gold" className="bg-black/40 text-[#C5A059] border-[#C5A059]/60">
              Sprint 0 Architecture Ready
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#FAF7F2]">
              Welcome, {tenant.name}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-xl font-light">
              Bridgecore Boutique Commerce multi-tenant engine is running. All tenant configuration, templates, themes, and translations are decoupled and ready for controlled administration.
            </p>
          </div>

          <Link
            href={`/${tenant.defaultLanguage}`}
            target="_blank"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C5A059] text-neutral-950 text-xs font-semibold uppercase tracking-wider hover:brightness-110 shadow-md transition-all"
          >
            <span>Live Public Store</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickStats.map((stat, i) => (
            <Card key={i} variant="default" className="p-5 bg-white border-neutral-200">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                {stat.label}
              </p>
              <p className="text-xl font-serif text-neutral-900 mt-1 font-medium">
                {stat.value}
              </p>
              <p className="text-[11px] text-neutral-400 mt-1 font-mono">{stat.desc}</p>
            </Card>
          ))}
        </div>

        {/* Admin Modules Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-medium text-neutral-900">
              Controlled Configuration Modules (Phase 1)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminModules.map((mod, i) => {
              const Icon = mod.icon;
              return (
                <Link key={i} href={mod.href} className="group block">
                  <Card
                    variant="default"
                    className="p-6 bg-white border-neutral-200 hover:border-[#C5A059] transition-all duration-200 h-full flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-3 rounded-lg bg-neutral-100 text-neutral-800 group-hover:bg-[#C5A059]/10 group-hover:text-[#917130] transition-colors">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          {mod.status}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-serif text-base font-semibold text-neutral-900 group-hover:text-[#5B1424] transition-colors">
                          {mod.title}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                          {mod.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#5B1424] group-hover:text-[#C5A059]">
                      <span>Configure Settings</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
