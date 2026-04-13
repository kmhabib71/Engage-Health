import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Engage Health — Rare Disease Research & Market Development",
  description:
    "For over 25 years, Engage Health has connected patients, researchers, and clinicians in the rare disease space — helping pharmaceutical and biotech companies identify patients, recruit for clinical trials, and get therapies to those who need them.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-[#f8f6f1] text-[#0f1a0f] antialiased">
        {children}
      </body>
    </html>
  );
}
