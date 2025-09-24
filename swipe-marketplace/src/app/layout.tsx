import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PWAProvider } from "@/components/PWAProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SwipeMarket - Immobilien, Fahrzeuge & Wertgegenstände",
  description: "Entdecke Immobilien, Fahrzeuge und Wertgegenstände durch einfaches Swipen. Like was dir gefällt, matche mit Verkäufern und chatte direkt.",
  keywords: "immobilien, fahrzeuge, wertgegenstände, marktplatz, swipe, tinder, kaufen, verkaufen, chat, match",
  authors: [{ name: "SwipeMarket Team" }],
  creator: "SwipeMarket",
  publisher: "SwipeMarket",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://swipemarket.app"),
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/de",
      "en-US": "/en",
    },
  },
  openGraph: {
    title: "SwipeMarket - Immobilien, Fahrzeuge & Wertgegenstände",
    description: "Entdecke Immobilien, Fahrzeuge und Wertgegenstände durch einfaches Swipen",
    url: "https://swipemarket.app",
    siteName: "SwipeMarket",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SwipeMarket App",
      },
    ],
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwipeMarket - Immobilien, Fahrzeuge & Wertgegenstände",
    description: "Entdecke Immobilien, Fahrzeuge und Wertgegenstände durch einfaches Swipen",
    images: ["/twitter-image.png"],
    creator: "@swipemarket",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "SwipeMarket",
    "application-name": "SwipeMarket",
    "msapplication-TileColor": "#2563eb",
    "msapplication-config": "/browserconfig.xml",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2563eb" },
    { media: "(prefers-color-scheme: dark)", color: "#1e40af" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        {/* PWA Meta Tags */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />

        {/* iOS Specific */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="SwipeMarket" />

        {/* App Icons */}
        <link rel="icon" href="/icons/icon-48x48.png" sizes="48x48" />
        <link rel="icon" href="/icons/icon-72x72.png" sizes="72x72" />
        <link rel="icon" href="/icons/icon-96x96.png" sizes="96x96" />
        <link rel="icon" href="/icons/icon-144x144.png" sizes="144x144" />
        <link rel="icon" href="/icons/icon-192x192.png" sizes="192x192" />
        <link rel="icon" href="/icons/icon-512x512.png" sizes="512x512" />

        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-57x57.png" sizes="57x57" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-60x60.png" sizes="60x60" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-72x72.png" sizes="72x72" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-76x76.png" sizes="76x76" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-114x114.png" sizes="114x114" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-120x120.png" sizes="120x120" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-144x144.png" sizes="144x144" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-152x152.png" sizes="152x152" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-167x167.png" sizes="167x167" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-180x180.png" sizes="180x180" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon-1024x1024.png" sizes="1024x1024" />

        {/* Windows/Microsoft */}
        <meta name="msapplication-TileImage" content="/icons/ms-tile-144x144.png" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* Splash Screens für iOS */}
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iPhone15ProMax_portrait.png"
        />
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iPhone15_portrait.png"
        />
        <link
          rel="apple-touch-startup-image"
          media="screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
          href="/splash/iPhone14Plus_portrait.png"
        />

        {/* Preconnect für Performance */}
        <link rel="preconnect" href="https://api.swipemarket.app" />
        <link rel="preconnect" href="https://cdn.swipemarket.app" />
        <link rel="dns-prefetch" href="https://analytics.swipemarket.app" />
      </head>
      <body className={inter.className}>
        <PWAProvider>
          {children}
        </PWAProvider>
      </body>
    </html>
  );
}
