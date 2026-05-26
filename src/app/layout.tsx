import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const SITE_URL = "https://cosx.ai";
const TITLE = "CosX — AI for Business Operations";
const DESCRIPTION =
  "We embed AI engineers into your business to build production-grade agents, workflows, and platforms that compound operational advantage.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — CosX",
  },
  description: DESCRIPTION,
  applicationName: "CosX",
  authors: [{ name: "CosX" }],
  creator: "CosX",
  publisher: "CosX",
  keywords: [
    "AI for business operations",
    "AI agents",
    "workflow automation",
    "AI engineering",
    "operational intelligence",
    "CosX",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "CosX",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
