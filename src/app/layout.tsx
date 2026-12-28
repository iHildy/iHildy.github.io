import "@/styles/globals.css";

import { type Metadata } from "next";
import { site, siteBio, siteUrls } from "@/data/site";

export const metadata: Metadata = {
  title: site.name,
  description: siteBio.short,
  icons: [{ rel: "icon", url: site.faviconPath }],
  metadataBase: new URL(siteUrls.base),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: siteUrls.base,
    siteName: site.name,
    title: site.name,
    description: siteBio.short,
    images: [
      {
        url: site.avatar.path,
        width: site.avatar.width,
        height: site.avatar.height,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: siteBio.short,
    images: [site.avatar.path],
    creator: siteUrls.twitterCreator,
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-900 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
