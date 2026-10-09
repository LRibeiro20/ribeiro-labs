import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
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
  title: "Luis Ribeiro | Senior Software Engineer",
  description: "Portfolio of Luis Ribeiro — Senior Software Engineer with 4+ years delivering production software across backend, mobile, web, cloud, and AI. Experienced in enterprise integrations including Daon IdentityX biometric systems, Google Cloud, Python, TypeScript, React, and React Native.",
  icons: {
    icon: "/logo.png",
  },
};

import Navbar from "@/components/Layout/Navbar";
import TurnstileWidget from "@/components/UI/TurnstileWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <TurnstileWidget />
        <SpeedInsights />
      </body>
    </html>
  );
}
