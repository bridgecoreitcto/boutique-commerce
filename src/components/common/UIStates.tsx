import React from "react";
import { AlertCircle, FolderOpen, Loader2 } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export function Loading({
  label = "Curating luxury drapes...",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-12 space-y-4 text-center min-h-[250px]",
        className
      )}
    >
      <Loader2 className="h-8 w-8 animate-spin text-[var(--color-accent)]" />
      <p className="text-sm font-medium tracking-wide text-[var(--color-text-secondary)]">
        {label}
      </p>
    </div>
  );
}

export function EmptyState({
  title = "No Items Available",
  description = "New seasonal masterworks are currently being woven by our artisans.",
  actionLabel,
  onAction,
  className,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-12 text-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-gold)]/40 bg-[var(--color-surface)]/50 space-y-4 max-w-md mx-auto my-8",
        className
      )}
    >
      <div className="p-3 rounded-full bg-[var(--color-surface)] text-[var(--color-accent)]">
        <FolderOpen className="h-6 w-6" />
      </div>
      <h4 className="font-[family-name:var(--font-heading-family)] text-lg text-[var(--color-text-primary)]">
        {title}
      </h4>
      <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="gold" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Something Went Wrong",
  description = "We encountered an unexpected error while retrieving boutique records.",
  retryLabel = "Try Again",
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-12 text-center rounded-[var(--radius-lg)] border border-red-200 bg-red-50/50 space-y-4 max-w-md mx-auto my-8",
        className
      )}
    >
      <div className="p-3 rounded-full bg-red-100 text-red-600">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h4 className="font-serif text-lg text-red-900">{title}</h4>
      <p className="text-xs text-red-700 leading-relaxed">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
