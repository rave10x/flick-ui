import type { Metadata } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { SiteHeader } from "@/components/site/site-header";
import { ScrollProgress } from "@/registry/flick/scroll-progress";
import { Toaster } from "@/registry/flick/toast";
import type { ReactNode } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const THEME_SCRIPT =
  "try{var t=localStorage.getItem('flick-theme');if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')}catch(e){}";

export const metadata: Metadata = {
  description:
    "Pre-styled, animated React components you copy into your project with one command.",
  title: "Flick UI",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html
    className={`${dmSans.variable} ${geistMono.variable} h-full antialiased`}
    lang="en"
    suppressHydrationWarning
  >
    <body className="flex min-h-full flex-col">
      <Script id="flick-theme" strategy="beforeInteractive">
        {THEME_SCRIPT}
      </Script>
      <ScrollProgress />
      <SiteHeader />
      {children}
      <Toaster />
    </body>
  </html>
);

export default RootLayout;
