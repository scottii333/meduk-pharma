import type { Metadata, Viewport } from "next";
import { Geist, Outfit } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WelcomeScreen } from "@/components/layout/welcome-screen";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SITE } from "@/content/site";

import "./globals.css";

// A geometric sans, close to the heavy letters of the logo's wordmark.
const display = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const sans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const TITLE = `${SITE.name} | ${SITE.titleTail}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  // Shared links show the title, description and opengraph-image on every platform.
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    locale: SITE.locale,
    title: TITLE,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#f5f9fc",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      {/* Browser extensions such as ColorZilla add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-surface focus:px-4 focus:text-blue-700"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <WelcomeScreen />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
