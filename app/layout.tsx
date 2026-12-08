import type { Metadata } from "next";
import { Manrope, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import CustomCursor from "@/components/ui/CustomCursor";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "GridX — Creative Design and Advert",
  description:
    "GridX: interior design, printing, branding, and signage. Walk through our houses to see our work, our shop, and get in touch.",
  openGraph: {
    title: "GridX — Creative Design and Advert",
    description:
      "Interior design, printing, branding, and signage. Walk through our houses to see our work, shop, and get in touch.",
    images: ["/images/brand/gridx-logo.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GridX — Creative Design and Advert",
    description: "Interior design, printing, branding, and signage.",
    images: ["/images/brand/gridx-logo.png"],
  },
};

export const viewport = {
  themeColor: "#090d1e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gx-navy text-gx-white overflow-x-hidden">
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
