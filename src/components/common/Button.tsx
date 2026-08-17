"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer tracking-wider uppercase text-xs";

    const variantClasses = {
      primary:
        "bg-[var(--color-primary)] text-[var(--color-primary-fg)] hover:opacity-95 shadow-sm hover:shadow-md active:scale-[0.99] border border-[var(--color-primary)]",
      secondary:
        "bg-[var(--color-secondary)] text-[var(--color-secondary-fg)] hover:opacity-95 active:scale-[0.99] border border-[var(--color-secondary)]",
      gold:
        "bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-muted)] to-[var(--color-accent)] text-[var(--color-accent-fg)] font-semibold hover:brightness-105 shadow-[0_4px_20px_var(--color-gold-glow)] hover:shadow-[0_6px_25px_var(--color-gold-glow)] active:scale-[0.99] border border-[var(--color-accent-muted)]/50",
      outline:
        "border border-[var(--color-border-gold)] text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-surface)] active:scale-[0.99]",
      ghost:
        "text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] active:scale-[0.99]",
      link:
        "text-[var(--color-primary)] underline-offset-4 hover:underline p-0 h-auto lowercase first-letter:uppercase",
    };

    const sizeClasses = {
      sm: "h-9 px-4 py-2 rounded-[var(--radius-sm)]",
      md: "h-11 px-6 py-2.5 rounded-[var(--radius-md)]",
      lg: "h-14 px-8 py-3.5 text-sm rounded-[var(--radius-md)]",
      icon: "h-10 w-10 p-0 rounded-full",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span>{children}</span>
          </div>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
