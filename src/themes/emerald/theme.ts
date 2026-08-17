import { ThemeConfig } from "../types";

/**
 * Emerald Gold Theme:
 * Visual direction:
 * - Regal emerald green (#0F382A)
 * - Champagne Gold (#D1AC00)
 * - Pure pearl cream background (#F8F9F5)
 */
export const emeraldGoldTheme: ThemeConfig = {
  id: "emerald-gold",
  name: "Emerald Silk Atelier",
  description: "Regal emerald green paired with champagne gold and pearl ivory silk tones.",
  colors: {
    primary: "#0F382A",           // Regal Deep Emerald
    primaryForeground: "#F7FAF8",
    secondary: "#08241B",         // Midnight Forest
    secondaryForeground: "#F7FAF8",
    accent: "#D4AF37",            // Champagne Gold
    accentForeground: "#0A1F17",
    background: "#F9FAF7",        // Pearl Cream
    surface: "#EFF3EE",           // Soft Sage Alabaster
    surfaceCard: "#FFFFFF",
    textPrimary: "#111C17",
    textSecondary: "#52635B",
    textMuted: "#889991",
    border: "#DEE5E0",
    borderGold: "#D4AF37",
    goldGlow: "rgba(212, 175, 55, 0.25)",
  },
  typography: {
    headingFont: "var(--font-playfair), 'Playfair Display', Georgia, serif",
    bodyFont: "var(--font-jakarta), 'Plus Jakarta Sans', sans-serif",
    headingWeight: "500",
    letterSpacingHeading: "0.02em",
  },
  radius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    full: "9999px",
  },
};
