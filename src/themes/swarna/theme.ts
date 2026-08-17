import { ThemeConfig } from "../types";

/**
 * Swarna Theme:
 * Visual direction:
 * - modern luxury
 * - premium saree/boutique aesthetic
 * - ivory / cream backgrounds (#FDFBF7, #F6F1E8)
 * - deep royal burgundy / maroon (#5B1424, #440D1B)
 * - antique gold accents (#C5A059, #D4AF37, #E5C378)
 * - elegant serif headings (Playfair Display / Cormorant / Georgia)
 * - clean modern sans-serif body (Plus Jakarta Sans)
 * - refined minimal UI with gold borders and subtle warmth
 */
export const swarnaTheme: ThemeConfig = {
  id: "swarna-gold",
  name: "Swarna Royal Gold & Burgundy",
  description: "Opulent royal Indian bridal luxury with deep burgundy, Swarna gold accents, and warm ivory foundations.",
  colors: {
    primary: "#641A1E",           // Primary Burgundy
    primaryForeground: "#FFFDF9", // White
    secondary: "#3D1115",         // Dark Wine
    secondaryForeground: "#FFFDF9", // White
    accent: "#B88932",            // Swarna Gold
    accentMuted: "#D4B06A",       // Muted Gold
    accentForeground: "#241612",  // Dark Brown
    background: "#F7F0E5",        // Warm Ivory
    surface: "#EFE2D0",           // Soft Cream
    surfaceCard: "#FFFDF9",       // White
    textPrimary: "#241612",       // Dark Brown
    textSecondary: "#5C4640",     // Refined Warm Slate Gray
    textMuted: "#8E7973",         // Subtle Muted Mauve/Taupe Gray
    border: "#E2D3C0",            // Warm Ivory Border
    borderGold: "#B88932",        // Swarna Gold Border
    goldGlow: "rgba(184, 137, 50, 0.25)",
  },
  typography: {
    headingFont: "var(--font-cormorant), var(--font-playfair), 'Cormorant Garamond', 'Playfair Display', Georgia, serif",
    bodyFont: "var(--font-inter), var(--font-jakarta), 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    headingWeight: "500",
    letterSpacingHeading: "0.02em",
  },
  radius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.875rem",
    full: "9999px",
  },
};
