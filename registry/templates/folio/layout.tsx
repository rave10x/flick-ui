import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/components/folio/site";

const geist = Geist({ variable: "--font-pf", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-pf-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.role}`,
  description: SITE.bio,
};

const themeScript = `try{var t=localStorage.getItem("pf-mode");var d=t?t==="dark":true;document.documentElement.classList.toggle("dark",d);var a=localStorage.getItem("pf-accent");if(a)document.documentElement.dataset.accent=a}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} dark antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
