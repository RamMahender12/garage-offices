import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Kalam } from "next/font/google";
import type { ReactNode } from "react";
import OfficesNav from "@/components/OfficesNav";
import OfficesFooter from "@/components/OfficesFooter";
import LoginDialog from "@/components/LoginDialog";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
// Handwriting for the notebook notes; Kalam is from the Indian Type Foundry.
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-kalam", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://offices.garage.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Garage Offices — the online office for schools, tutors and growing businesses",
    template: "%s · Garage Offices",
  },
  description:
    "Run classes, a community, events, bookings and a store from one online office. Free to start, with UPI and card payments built in.",
  openGraph: { siteName: "Garage Offices", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0c0e",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${kalam.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <OfficesNav />
        <main>{children}</main>
        <OfficesFooter />
        <LoginDialog />
      </body>
    </html>
  );
}
