import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import CookieConsent from "./components/CookieConsent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marabunta-labs.vercel.app"),
  title: {
    default: "Marabunta Labs | Apps, Tools and Games",
    template: "%s | Marabunta Labs",
  },
  description: "Explore Marabunta Labs: a personal lab creating VS Code extensions, web apps, games and more.",
  alternates: { canonical: "/" },
  authors: [{ name: "Marabunta Labs", url: "https://marabunta-labs.vercel.app" }],
  twitter: {
    card: "summary_large_image",
    site: "@marabunta_labs",
    creator: "@parodin",
    title: "Marabunta Labs | Apps, Tools and Games",
    description: "A personal lab creating tools, apps and games.",
  },
  openGraph: {
    type: "website",
    url: "https://marabunta-labs.vercel.app",
    title: "Marabunta Labs",
    description: "Explore Marabunta Labs: a personal lab creating VS Code extensions, web apps, games and more.",
    siteName: "Marabunta Labs",
    locale: "en_US",
  },
  verification: {
    google: '9E9qC957fjoZRJkZ-oF2MVGW07hf21zbklJXKRMtToY',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
        <CookieConsent privacyHref="/privacy" />
        <div className="bg-noise"></div>
      </body>
    </html>
  );
}
