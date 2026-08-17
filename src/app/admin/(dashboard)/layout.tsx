import React from "react";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { resolveTenant } from "@/tenant/tenant-resolver";
import { TenantProvider } from "@/tenant/tenant.context";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata = {
  title: "Admin Dashboard | Bridgecore Boutique Commerce",
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const tenant = await resolveTenant();

  return (
    <TenantProvider tenant={tenant}>
      <div className="min-h-screen flex bg-neutral-50 text-neutral-900 font-sans">
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {children}
        </div>
      </div>
    </TenantProvider>
  );
}
