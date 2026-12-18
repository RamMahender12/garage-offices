import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Nunito, Space_Grotesk } from "next/font/google";
import CustomizePage from "@/components/CustomizePage";

// Extra fonts the founder can pick for their office page; loaded only here.
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: "Customize template",
  robots: { index: false },
};

export default function Page() {
  return (
    <div className={`${grotesk.variable} ${fraunces.variable} ${nunito.variable}`}>
      <Suspense>
        <CustomizePage />
      </Suspense>
    </div>
  );
}
