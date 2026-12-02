import type { Metadata } from "next";
import siteData from "@/data/products.json";
import { PlaybookUrgencyToast } from "@/components/PlaybookUrgencyToast";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kitchen.kinfinds.com"),
  title: `${siteData.brandName} — Top Curated Picks`,
  description: siteData.tagline,
  verification: {
    other: {
      "p:domain_verify": "2eace0b0f5b75a28368e7653805528f7",
    },
  },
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
      <body className="bg-stone-50 text-stone-900 antialiased min-h-screen">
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
