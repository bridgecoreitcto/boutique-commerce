import { ThemeConfig } from "../types";

/**
 * Swarna Theme:
 * Radiant Gold + Pure White Indian Handloom Luxury:
 * - Clean light ivory & crisp white background (#FFFFFF, #FDFBF7)
 * - Deep charcoal / black typography (#1A1A1A)
 * - Radiant warm gold accents (#C5A059, #D4AF37)
 * - Clean modern typography & gold glow pill buttons
 */
export const swarnaTheme: ThemeConfig = {
  id: "swarna-gold",
  name: "Swarna Royal Gold & Pure White",
  description: "Luminous Royal Gold and crisp Pure White luxury aesthetic with bright pearl foundations, high contrast black typography, and sparkling 24K gold accents.",
  colors: {
    primary: "#111111",           // High-contrast Deep Black
    primaryForeground: "#FFFFFF", // Pure White
    secondary: "#24201A",         // Warm Charcoal
    secondaryForeground: "#FFFFFF",
    accent: "#D4AF37",            // Bright Radiant Royal Gold (24K)
    accentMuted: "#F3D98A",       // Shimmer Champagne Gold Highlight
    accentForeground: "#111111",
    background: "#FFFFFF",        // Crisp Brilliant Pure White
    surface: "#FCFBF7",           // Luminous Pearl White (Brighter & Clean)
    surfaceCard: "#FFFFFF",       // Crisp Pure White Card
    textPrimary: "#111111",       // Sharp High Contrast Black
    textSecondary: "#444444",     // Crisp Charcoal Gray
    textMuted: "#707070",         // Clean Neutral Gray
    border: "#EFECE6",            // Bright Crisp Ivory Border
    borderGold: "#D4AF37",        // Bright Lustrous Gold Border
    goldGlow: "rgba(212, 175, 55, 0.35)", // Luminous Radiant Gold Glow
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
