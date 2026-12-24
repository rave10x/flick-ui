import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/components/trace/site";

const display = Space_Grotesk({ variable: "--font-tr-display", subsets: ["latin"] });
const sans = Plus_Jakarta_Sans({ variable: "--font-tr-sans", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-tr-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
};

const themeScript = `try{var t=localStorage.getItem("tr-mode");var d=t==="dark";document.documentElement.classList.toggle("dark",d);var a=localStorage.getItem("tr-accent");if(a)document.documentElement.dataset.accent=a}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-[100dvh]">{children}</body>
    </html>
  );
}
