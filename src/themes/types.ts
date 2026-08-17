export interface ThemeColors {
  primary: string;         // e.g. Deep Burgundy #641A1E
  primaryForeground: string; // #FFFDF9
  secondary: string;       // e.g. Dark Wine #3D1115
  secondaryForeground: string;
  accent: string;          // e.g. Swarna Gold #B88932
  accentMuted?: string;    // e.g. Muted Gold #D4B06A
  accentForeground: string; // #241612
  background: string;      // Warm Ivory #F7F0E5
  surface: string;         // Soft Cream #EFE2D0
  surfaceCard: string;     // Pure White #FFFDF9
  textPrimary: string;     // Dark Brown #241612
  textSecondary: string;   // Refined Warm Gray
  textMuted: string;       // Subtle taupe
  border: string;          // Subtle divider #EFE2D0
  borderGold: string;      // Luxurious golden border #D4B06A / #B88932
  goldGlow: string;        // Box shadow / subtle glow rgba
}

export interface ThemeTypography {
  headingFont: string;     // e.g. "Playfair Display", "Cinzel", "Cormorant Garamond", Georgia, serif
  bodyFont: string;        // e.g. "Plus Jakarta Sans", "Inter", sans-serif
  headingWeight: string;   // "400" | "500" | "600" | "700"
  letterSpacingHeading: string; // e.g. "0.05em"
}

export interface ThemeRadius {
  sm: string;
  md: string;
  lg: string;
  full: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
  typography: ThemeTypography;
  radius: ThemeRadius;
}
