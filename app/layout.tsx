import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.taxidrift.se";
const siteTitle = "Taxidrift – Digital plattform för taxiadministration";
const siteDescription =
  "Taxidrift digitaliserar administrationen för taxi- och åkeribolag med tidsrapportering, scheman och ersättningar i ett och samma verktyg.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Taxidrift",
  },
  description: siteDescription,
  applicationName: "Taxidrift",
  generator: "Next.js",
  category: "business",
  keywords: [
    "taxiapp",
    "åkeri system",
    "taxi administration",
    "digitalisera taxiföretag",
    "taxidrift",
    "schemaläggning taxi",
    "fordonshantering",
  ],
  authors: [{ name: "Taxidrift" }],
  publisher: "Taxidrift",
  creator: "Taxidrift",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: siteUrl,
    siteName: "Taxidrift",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/appvieww.png",
        width: 1200,
        height: 900,
        alt: "Skärmdump av Taxidrift plattformen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/appvieww.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
