import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { SiteHeader } from "@/components/site/site-header";
import { buildSocialMetadata } from "@/lib/og/metadata";
import { SITE_URL } from "@/lib/registry";
import { ScrollProgress } from "@/registry/flick/scroll-progress";
import { Toaster } from "@/registry/flick/toast";
import type { ReactNode } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const THEME_SCRIPT =
  "try{if(localStorage.getItem('flick-theme')==='dark')document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark')}catch(e){}";

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  "zCBZc8XuiB5uqy1j1QBbJCwJBE-IhE5XPc7E-I_wkqk";
const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5SKRPBHJ";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  ...buildSocialMetadata(
    "Flick UI",
    "Pre-styled, animated React components you copy into your project with one command."
  ),
  metadataBase: new URL(SITE_URL),
  verification: { google: googleVerification },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html
    className={`${inter.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    lang="en"
    suppressHydrationWarning
  >
    <body className="flex min-h-full flex-col">
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        strategy="beforeInteractive"
      />
      <Script id="google-tag-init" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
      </Script>
      <Script id="flick-theme" strategy="beforeInteractive">
        {THEME_SCRIPT}
      </Script>
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      ) : null}
      <ScrollProgress />
      <SiteHeader />
      {children}
      <Toaster />
      <Analytics />
    </body>
  </html>
);

export default RootLayout;
