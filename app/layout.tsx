import "../styles/globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { ThemeModeScript } from "flowbite-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import MainBottomNavigation from "@/components/shared/MainBottomNavigation";
import PostHogProvider from "@/components/providers/PostHogProvider";
import { siteConfig } from "@/lib/site";
import { getSiteTheme } from "@/lib/services/theme.service";

const sans = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});
const display = Inter_Tight({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
// Fraunces (serif accent) is self-hosted via @font-face in styles/globals.css:
// next/font/google 14.1 crashes on Fraunces in CI builds.

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author, url: siteConfig.linkedin }],
  creator: siteConfig.author,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/assets/images/logo.png",
    apple: "/assets/images/logo.png",
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = await getSiteTheme();
  return (
    <html
      lang="vi"
      data-theme={theme}
      className={`${sans.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content never stays hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <ThemeModeScript />
      </head>
      <body className="min-h-screen pb-24 sm:pb-0">
        <PostHogProvider />
        <Header />
        {children}
        <Footer />
        <MainBottomNavigation />
      </body>
    </html>
  );
}
