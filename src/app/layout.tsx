import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Bridgecore Boutique Commerce",
    default: "Bridgecore Boutique Commerce | Multi-Tenant Luxury Retail Platform",
  },
  description:
    "Enterprise-grade multi-tenant boutique commerce platform for haute couture, luxury silks, and artisanal handloom retailers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-text-primary)] font-[family-name:var(--font-body-family)]">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
