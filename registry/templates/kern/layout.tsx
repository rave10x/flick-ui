import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/components/kern/site";

const sans = Schibsted_Grotesk({ variable: "--font-kn", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-kn-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${SITE.name}: ${SITE.role.toLowerCase()} for product teams`,
  description: SITE.description,
};

const themeScript = `try{var t=localStorage.getItem("kn-mode");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);var a=localStorage.getItem("kn-accent");if(a)document.documentElement.dataset.accent=a}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-[100dvh]">{children}</body>
    </html>
  );
}
