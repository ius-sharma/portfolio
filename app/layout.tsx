import type { Metadata } from "next";
import "@fontsource-variable/geologica/full.css";
import { Analytics } from "@vercel/analytics/next";
import { siteName, siteUrl } from "./seo-config";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Ayush Sharma | Websites for Small Shops & Businesses",
    template: "%s | Ayush Sharma",
  },
  description:
    "Ayush Sharma designs and builds fast websites for small shops and businesses, start to finish, plus AI chatbots and lead automation. Creator of BoringTools (101 tools in 100 days).",
  applicationName: siteName,
  keywords: [
    "Ayush Sharma",
    "website for small business",
    "shop website",
    "freelance web developer",
    "web design for shops",
    "Next.js developer",
    "AI chatbot for business",
    "lead automation",
    "BoringTools",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Ayush Sharma | Websites for Small Shops & Businesses",
    description:
      "Fast websites for small shops and businesses, built start to finish by Ayush Sharma.",
    siteName,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ayush Sharma: websites that get shops found",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Sharma | Websites for Small Shops & Businesses",
    description:
      "Fast websites for small shops and businesses, built start to finish by Ayush Sharma.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
