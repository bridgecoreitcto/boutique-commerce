"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Globe,
  Palette,
  Sparkles,
  Store,
  Languages,
  LogOut,
  ExternalLink,
  Shield,
} from "lucide-react";
import { useTenant } from "@/tenant/tenant.context";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/website", label: "Homepage & Sections", icon: Globe },
  { href: "/admin/branding", label: "Branding & Media", icon: Sparkles },
  { href: "/admin/appearance", label: "Theme & Styling", icon: Palette },
  { href: "/admin/languages", label: "Languages & i18n", icon: Languages },
  { href: "/admin/store", label: "Store & Concierge", icon: Store },
];

export function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const tenant = useTenant();

  const handleSignOut = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      toast.success("Signed out successfully");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out");
    }
  };

  return (
    <aside className="w-64 bg-[#141213] text-white/85 flex flex-col justify-between border-r border-white/10 shrink-0 h-screen sticky top-0">
      {/* Top Brand Banner */}
      <div>
        <div className="p-6 border-b border-white/10 space-y-2">
          <div className="flex items-center gap-2 text-[#C5A059]">
            <Shield className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Bridgecore Admin
            </span>
          </div>
          <h2 className="font-serif text-lg text-white font-medium truncate">
            {tenant.branding.brandName}
          </h2>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] text-white/50 capitalize font-mono">
              Tenant: {tenant.slug}
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded-md text-xs font-medium tracking-wide transition-all duration-150",
                  isActive
                    ? "bg-[#C5A059]/20 text-[#E5C378] border-l-2 border-[#C5A059]"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href={`/${tenant.defaultLanguage}`}
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-md text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span>View Public Store</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-md text-xs text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer text-left"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
