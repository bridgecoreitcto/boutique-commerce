"use client";

import React from "react";
import { Bell, User } from "lucide-react";
import { useTenant } from "@/tenant/tenant.context";

export function AdminHeader({ title }: { title: string }) {
  const tenant = useTenant();

  return (
    <header className="h-16 border-b border-neutral-200 bg-white px-8 flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-lg font-serif font-medium text-neutral-900">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xs text-neutral-500 font-mono">
          {tenant.domain}
        </span>
        <button
          className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-neutral-700 transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2.5 pl-3 border-l border-neutral-200">
          <div className="h-8 w-8 rounded-full bg-neutral-900 text-[#C5A059] flex items-center justify-center font-serif text-sm">
            <User className="h-4 w-4" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs font-semibold text-neutral-900">Admin User</p>
            <p className="text-[10px] text-neutral-500 capitalize">{tenant.name}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
