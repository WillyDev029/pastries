import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maisonpatisserie.vercel.app"),
  title: {
    default: `${site.brand} | Artisan Pastry Bakery in New York`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  keywords: [
    "pastry bakery",
    "artisan pastries",
    "croissants",
    "cupcakes",
    "macarons",
    "New York bakery",
    "Maison Pâtisserie",
    "fresh pastries United States",
  ],
  authors: [{ name: site.brand }],
  openGraph: {
    title: `${site.brand} | Artisan Pastries`,
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} | Artisan Pastries`,
    description: site.description,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
