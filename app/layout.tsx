import type { Metadata, Viewport } from "next";
import { Archivo, Federo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteName, siteUrl } from "./seo-config";
import { introScript } from "./intro";
import "./globals.css";

const federo = Federo({ weight: "400", subsets: ["latin"], variable: "--font-federo" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

const title = "Ayush Sharma | Developer, open to SDE internships";
const description =
  "Computer engineering student who builds for web, Android and AI. 101 browser tools in 100 days, a Hinglish voice assistant, and pull requests merged into Kestra and Apache ShenYu.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s | Ayush Sharma" },
  description,
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", url: "/", title, description, siteName },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#4a0910" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${federo.variable} ${archivo.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
