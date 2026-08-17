"use client";

import React, { createContext, useContext, useMemo } from "react";
import { TenantConfig } from "./types";

interface TenantContextValue {
  tenant: TenantConfig;
}

const TenantContext = createContext<TenantContextValue | null>(null);

export interface TenantProviderProps {
  tenant: TenantConfig;
  children: React.ReactNode;
}

export function TenantProvider({ tenant, children }: TenantProviderProps) {
  const value = useMemo(() => ({ tenant }), [tenant]);

  return (
    <TenantContext.Provider value={value}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant(): TenantConfig {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error("useTenant must be used within a <TenantProvider />");
  }
  return context.tenant;
}
