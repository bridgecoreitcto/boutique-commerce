import { ThemeConfig } from "./types";
import { swarnaTheme } from "./swarna/theme";
import { emeraldGoldTheme } from "./emerald/theme";

export * from "./types";
export { swarnaTheme } from "./swarna/theme";
export { emeraldGoldTheme } from "./emerald/theme";

/**
 * Theme Registry mapping theme ID to ThemeConfig
 */
export const THEME_REGISTRY: Record<string, ThemeConfig> = {
  "swarna-gold": swarnaTheme,
  "emerald-gold": emeraldGoldTheme,
};

/**
 * Resolves a theme by ID with graceful fallback to swarna-gold
 */
export function getTheme(themeId?: string): ThemeConfig {
  if (!themeId) return swarnaTheme;
  return THEME_REGISTRY[themeId] || swarnaTheme;
}

/**
 * Generates dynamic CSS variables injected into the root/tenant layout
 */
export function getThemeCssVariables(theme: ThemeConfig): Record<string, string> {
  return {
    "--color-primary": theme.colors.primary,
    "--color-primary-fg": theme.colors.primaryForeground,
    "--color-secondary": theme.colors.secondary,
    "--color-secondary-fg": theme.colors.secondaryForeground,
    "--color-accent": theme.colors.accent,
    "--color-accent-muted": theme.colors.accentMuted || "#D4B06A",
    "--color-accent-fg": theme.colors.accentForeground,
    "--color-background": theme.colors.background,
    "--color-surface": theme.colors.surface,
    "--color-surface-card": theme.colors.surfaceCard,
    "--color-text-primary": theme.colors.textPrimary,
    "--color-text-secondary": theme.colors.textSecondary,
    "--color-text-muted": theme.colors.textMuted,
    "--color-border": theme.colors.border,
    "--color-border-gold": theme.colors.borderGold,
    "--color-gold-glow": theme.colors.goldGlow,
    "--font-heading-family": theme.typography.headingFont,
    "--font-body-family": theme.typography.bodyFont,
    "--font-heading-weight": theme.typography.headingWeight,
    "--letter-spacing-heading": theme.typography.letterSpacingHeading,
    "--radius-sm": theme.radius.sm,
    "--radius-md": theme.radius.md,
    "--radius-lg": theme.radius.lg,
    "--radius-full": theme.radius.full,
  };
}
