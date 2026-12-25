import type { Metadata, Viewport } from "next";
import { Lora, Manrope } from "next/font/google";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { getOrganizationSchema } from "@/lib/seo-schemas";
import {
  getPublicNavigation,
  getPublicPrograms,
  getPublicSite,
} from "@/lib/public-content";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";
import { BrowserErrorReporter } from "@/components/monitoring/browser-error-reporter";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const siteUrl = getSiteUrl();

/** Settings, programs and other text come from the admin, so no page is frozen at build time. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getPublicSite();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${site.name} | ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    icons: {
      icon: "/icon.png",
      apple: "/icon-180.png",
    },
    openGraph: {
      type: "website",
      locale: "en_GH",
      url: siteUrl,
      siteName: site.name,
      title: site.name,
      description: site.description,
    },
    twitter: {
      card: "summary_large_image",
      title: site.name,
      description: site.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#46A0DC",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [site, navigation, programs] = await Promise.all([
    getPublicSite(),
    getPublicNavigation(),
    getPublicPrograms(),
  ]);

  return (
    <html lang="en" className={`${manrope.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={getOrganizationSchema(site)} />
        <SiteChrome
          site={site}
          navigation={navigation}
          programLinks={programs.map((program) => ({
            label: program.title,
            href: `/programs/${program.slug}`,
          }))}
        >
          {children}
        </SiteChrome>
        <BrowserErrorReporter />
      </body>
    </html>
  );
}
