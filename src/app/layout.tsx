import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "700", "900"],
  style: ["normal", "italic"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AGA BABA — Casablanca's Coffee Sanctuary",
  description:
    "Discover AGA BABA in Casablanca — a refined coffee experience where Moroccan tradition meets modern craft. Specialty coffee, artisan pastries, unforgettable atmosphere.",
  keywords: [
    "AGA BABA",
    "coffee Casablanca",
    "specialty coffee Morocco",
    "café Casablanca",
    "Moroccan coffee",
    "best café Casablanca",
  ],
  openGraph: {
    title: "AGA BABA — Casablanca's Coffee Sanctuary",
    description:
      "Where every cup tells a story. Specialty coffee in the heart of Casablanca.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="grain font-sans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
