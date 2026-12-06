import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BlueprintGrid } from "@/components/grid/BlueprintGrid";
import { CartProvider } from "@/lib/cart-context";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "GridX Creatives — Design, Signage & Production Studio",
  description:
    "GridX Creatives is an Ethiopian design, advertising and production studio: branding, lightboxes & signage, banners, interior architecture and custom apparel. Addis Ababa & Nekemte.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy text-white">
        <CartProvider>
          <BlueprintGrid />
          <SiteHeader />
          <main className="flex-1 relative z-10">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
