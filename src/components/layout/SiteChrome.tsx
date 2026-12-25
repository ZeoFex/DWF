"use client";

import { usePathname } from "next/navigation";
import type { NavItem, SiteConfig } from "@/types";
import {
  AnnouncementBar,
  Footer,
  Header,
  WhatsAppButton,
} from "@/components";

interface SiteChromeProps {
  site: SiteConfig;
  navigation: NavItem[];
  programLinks: { label: string; href: string }[];
  children: React.ReactNode;
}

export function SiteChrome({
  site,
  navigation,
  programLinks,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <AnnouncementBar announcement={site.announcementBar} />
      <Header navigation={navigation} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer site={site} navigation={navigation} programLinks={programLinks} />
      <WhatsAppButton contact={site.contact} />
    </>
  );
}
