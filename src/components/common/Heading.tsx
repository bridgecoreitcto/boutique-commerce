import React from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "display" | "h1" | "h2" | "h3" | "h4" | "subtitle";
  accent?: boolean;
}

const sizeClasses = {
  display: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.1] tracking-tight",
  h1: "text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.15]",
  h2: "text-2xl sm:text-3xl md:text-4xl font-normal leading-snug",
  h3: "text-xl sm:text-2xl md:text-3xl font-medium leading-snug",
  h4: "text-lg sm:text-xl font-medium leading-normal",
  subtitle: "text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-[var(--color-accent)]",
};

export function Heading({
  as: Component = "h2",
  size = "h2",
  accent = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component
      className={cn(
        "font-[family-name:var(--font-heading-family)]",
        sizeClasses[size],
        accent && "text-[var(--color-accent)]",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
