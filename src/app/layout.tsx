import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAFA",
};

export const metadata: Metadata = {
  title: "LightLoad | Migrate Your Slow AI Website to Lightning-Fast Static Sites",
  description:
    "Your Bolt.new or Lovable site loads in 20 seconds. We make it load in 2.6. Free speed audit for AI-generated websites. Get 7x faster loading, better SEO, and higher conversions.",
  keywords: [
    "website migration",
    "static site",
    "fast website",
    "Bolt.new alternative",
    "Lovable alternative",
    "Base44 migration",
    "page speed optimization",
    "Core Web Vitals",
    "SEO optimization",
  ],
  authors: [{ name: "LightLoad" }],
  creator: "LightLoad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lightload.dev",
    siteName: "LightLoad",
    title: "Migrate Your Slow AI Website | 7x Faster Loading",
    description:
      "Your Bolt.new or Lovable site loads in 20 seconds. We make it load in 2.6. Free speed audit.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "LightLoad - 7x Faster Website Loading",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Migrate Your Slow AI Website | 7x Faster Loading",
    description:
      "Your Bolt.new or Lovable site loads in 20 seconds. We make it load in 2.6. Free speed audit.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://lightload.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="canonical" href="https://lightload.dev" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
