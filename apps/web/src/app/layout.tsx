import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BugRadar - Bounty Program Intelligence",
    template: "%s | BugRadar",
  },
  description: "Track bug bounty programs, target changes, and platform updates in real-time.",
  keywords: ["bug bounty", "hackerone", "bugcrowd", "intigriti", "yeswehack", "immunefi", "vdp", "bbp"],
  authors: [{ name: "Alex Mirici" }],
  creator: "Alex Mirici",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bugradar.io",
    siteName: "BugRadar",
    title: "BugRadar - Bounty Program Intelligence",
    description: "Track bug bounty programs, target changes, and platform updates in real-time.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BugRadar - Bounty Program Intelligence",
    description: "Track bug bounty programs, target changes, and platform updates in real-time.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-foreground`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
