import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import JsonLd from "@/components/seo/JsonLd";
import {
  organizationJsonLd,
  pageMetadata,
  websiteJsonLd,
} from "@/lib/seo";
import { getSeoSettings } from "@/lib/seo-store";
import "../globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSeoSettings();

  return {
    ...pageMetadata({
      title: "Domains, Hosting & Business Email in Lahore",
      description: settings.defaultDescription,
      path: "/",
      siteName: settings.siteName,
    }),
    metadataBase: new URL(settings.canonicalUrl),
    applicationName: settings.siteName,
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${display.variable}`}>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        {children}
      </body>
    </html>
  );
}
