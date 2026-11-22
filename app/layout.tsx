import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ScrollProgress } from "@/registry/flick/scroll-progress";
import { Toaster } from "@/registry/flick/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const THEME_SCRIPT =
  "try{var t=localStorage.getItem('flick-theme');if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')}catch(e){}";

export const metadata: Metadata = {
  title: "Flick UI",
  description: "Animated micro-interactions you can copy into any project.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="flick-theme" strategy="beforeInteractive">
          {THEME_SCRIPT}
        </Script>
        <ScrollProgress />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
