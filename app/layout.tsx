import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "GridX — Creative Design and Advert",
  description:
    "GridX: interior design, printing, branding, and signage. Walk through our houses to see our work, our shop, and get in touch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full bg-gx-navy text-gx-white overflow-x-hidden">{children}</body>
    </html>
  );
}
