import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import OfficesNav from "@/components/OfficesNav";
import OfficesFooter from "@/components/OfficesFooter";
import LoginDialog from "@/components/LoginDialog";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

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
  themeColor: "#fbf8f1",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#fbf8f1] font-sans text-[#17150f] antialiased">
        <OfficesNav />
        <main>{children}</main>
        <OfficesFooter />
        <LoginDialog />
      </body>
    </html>
  );
}
