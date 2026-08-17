import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "primary" | "outline" | "surface";
}

const variantClasses = {
  gold: "bg-[var(--color-surface)] text-[var(--color-accent)] border border-[var(--color-border-gold)]",
  primary: "bg-[var(--color-primary)] text-[var(--color-primary-fg)]",
  outline: "border border-[var(--color-border)] text-[var(--color-text-secondary)]",
  surface: "bg-[var(--color-surface)] text-[var(--color-text-primary)]",
};

export function Badge({
  variant = "gold",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] rounded-full",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
