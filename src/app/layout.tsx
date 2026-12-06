import type { Metadata } from "next";
import siteData from "@/data/products.json";
import network from "@/data/network.json";
import { PlaybookUrgencyToast } from "@/components/PlaybookUrgencyToast";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || network.current.url),
  title: `${siteData.brandName} — ${network.current.heroHeadline}`,
  description: siteData.tagline,
  ...(network.current.pinterestVerify
    ? {
        verification: {
          other: {
            "p:domain_verify": network.current.pinterestVerify,
          },
        },
      }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteData.brandName} — ${siteData.niche}`,
    description: siteData.tagline,
    numberOfItems: siteData.products.length,
    itemListElement: siteData.products.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: p.title,
      url: `/products/${p.slug || p.asin}`,
    })),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600..800;1,9..144,600..700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body
        style={{ backgroundColor: network.current.theme.pageBg }}
        className="text-stone-900 antialiased min-h-screen"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
        {children}
        <PlaybookUrgencyToast ebook={siteData.ebook} />
      </body>
    </html>
  );
}
