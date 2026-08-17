import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "surface" | "primary" | "dark";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const variantStyles = {
  default: "bg-[var(--color-background)] text-[var(--color-text-primary)]",
  surface: "bg-[var(--color-surface)] text-[var(--color-text-primary)]",
  primary: "bg-[var(--color-primary)] text-[var(--color-primary-fg)]",
  dark: "bg-[var(--color-secondary)] text-[var(--color-secondary-fg)]",
};

const paddingStyles = {
  none: "py-0",
  sm: "py-8 md:py-12",
  md: "py-12 md:py-20",
  lg: "py-16 md:py-28",
  xl: "py-24 md:py-36",
};

export function Section({
  variant = "default",
  padding = "lg",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden transition-colors duration-300",
        variantStyles[variant],
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
