import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "bordered" | "gold";
  hover?: boolean;
}

const variantClasses = {
  default: "bg-[var(--color-surface-card)] border border-[var(--color-border)]",
  elevated: "bg-[var(--color-surface-card)] shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-[var(--color-border)]",
  bordered: "bg-transparent border border-[var(--color-border)]",
  gold: "bg-[var(--color-surface-card)] border border-[var(--color-border-gold)]/40 hover:border-[var(--color-border-gold)] shadow-sm",
};

export function Card({
  variant = "default",
  hover = true,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)] overflow-hidden transition-all duration-300",
        variantClasses[variant],
        hover && "hover:-translate-y-1 hover:shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
