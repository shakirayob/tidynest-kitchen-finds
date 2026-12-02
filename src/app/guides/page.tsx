import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, ShieldCheck } from "lucide-react";
import guidesData from "@/data/guides.json";
import siteData from "@/data/products.json";
import { EbookPromoCard } from "@/components/EbookPromoCard";

export const metadata: Metadata = {
  title: `Kitchen Organization Guides & Tips — ${siteData.brandName}`,
  description:
    "Practical, space-saving kitchen organization guides, pantry storage systems, under-sink hacks, and top-rated Amazon organizers.",
  alternates: {
    canonical: "https://kitchen.kinfinds.com/guides",
  },
};

export default function GuidesIndexPage() {
  const guides = guidesData.guides;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-extrabold text-lg tracking-tight text-stone-900 flex items-center gap-2.5 shrink-0"
          >
            <img
              src="/images/brand-icon.png"
              alt={`${siteData.brandName} logo`}
              className="w-7 h-7 rounded-lg object-cover border border-stone-200"
            />
            {siteData.brandName}
          </Link>
          <div className="flex items-center gap-5 text-sm font-semibold text-stone-600">
            <Link href="/" className="hover:text-stone-900 transition">
              Catalog
            </Link>
            <Link href="/guides" className="text-amber-700 font-bold">
              Guides
            </Link>
            <Link href="/about" className="hover:text-stone-900 transition hidden sm:inline">
              About
            </Link>
          </div>
        </div>
      </nav>

      <header className="bg-stone-950 text-stone-50 border-b border-stone-800 py-12 md:py-16 px-5">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Kitchen Organization Editorial Guides
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Practical Kitchen Organization Guides &amp; Storage Hacks
          </h1>
          <p className="text-stone-300 max-w-2xl text-sm md:text-base leading-relaxed">
            Actionable, clutter-busting guides on pantry containers, fridge drawers, under-sink pull-outs, and spice racks—paired with our top-rated kitchen organizers.
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden flex flex-col hover:border-amber-400 hover:shadow-lg transition group"
            >
              <div className="aspect-square w-full bg-stone-100 overflow-hidden">
                <img
                  src={guide.heroImage}
                  alt={guide.heroAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                    <span className="text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full font-bold">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="font-extrabold text-lg text-stone-900 leading-snug group-hover:text-amber-700 transition">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900 group-hover:text-amber-700">
                  Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <EbookPromoCard ebook={siteData.ebook} />
        </div>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-10 px-5 text-center text-xs text-stone-500 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-5 font-semibold text-stone-700">
          <Link href="/" className="hover:text-stone-900">Catalog</Link>
          <Link href="/guides" className="hover:text-stone-900">Guides</Link>
          <Link href="/about" className="hover:text-stone-900">About Us</Link>
          <Link href="/privacy" className="hover:text-stone-900">Privacy &amp; Disclosure</Link>
          {siteData.pinterestUrl && (
            <a
              href={siteData.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-700 hover:text-rose-800 font-bold"
            >
              Pinterest ({siteData.pinterestHandle || "Follow"})
            </a>
          )}
        </div>
        <p className="inline-flex items-center justify-center gap-1.5 text-stone-600 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          As an Amazon Associate, {siteData.brandName} earns from qualifying purchases (#ad).
        </p>
      </footer>
    </div>
  );
}
