import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, BookOpen, Clock, ShieldCheck, Star } from "lucide-react";
import siteData from "@/data/products.json";
import guidesData from "@/data/guides.json";
import ProductDirectoryGrid from "@/components/ProductDirectoryGrid";
import { EbookPromoCard } from "@/components/EbookPromoCard";

export const metadata: Metadata = {
  title: `${siteData.brandName} — Top ${siteData.niche} Reviews & Buying Guide`,
  description: siteData.tagline,
  alternates: {
    canonical: "https://kitchen.kinfinds.com/",
  },
};

export default function HomePage() {
  const products = siteData.products;
  const featured = products[0];

  // Pick 3 distinct-category favorites for Editor's Top Picks (excluding Hero #1)
  const usedTopCategories = new Set<string>(featured ? [featured.category] : []);
  const topRated: typeof products = [];
  for (const item of products) {
    if (topRated.length >= 3) break;
    if (featured && item.asin === featured.asin) continue;
    if (usedTopCategories.has(item.category)) continue;
    usedTopCategories.add(item.category);
    topRated.push(item);
  }

  // Round-robin interleave catalog across categories, starting with categories
  // not already shown in Hero or Editor's Top Picks so Row 1 has zero repetition.
  const shownAsins = new Set<string>([
    ...(featured ? [featured.asin] : []),
    ...topRated.map((p) => p.asin),
  ]);
  const byCategory = new Map<string, typeof products>();
  for (const p of products) {
    const list = byCategory.get(p.category) ?? [];
    list.push(p);
    byCategory.set(p.category, list);
  }
  const catOrder = [...byCategory.keys()].sort((a, b) => {
    const aShown = usedTopCategories.has(a) ? 1 : 0;
    const bShown = usedTopCategories.has(b) ? 1 : 0;
    return aShown - bShown;
  });
  const diversifiedProducts: typeof products = [];
  const deferredShown: typeof products = [];
  let added = true;
  while (added) {
    added = false;
    for (const cat of catOrder) {
      const q = byCategory.get(cat);
      if (q && q.length > 0) {
        const next = q.shift()!;
        if (shownAsins.has(next.asin) && diversifiedProducts.length < 6) {
          deferredShown.push(next);
        } else {
          diversifiedProducts.push(next);
        }
        added = true;
      }
    }
  }
  const orderedCatalog = [...diversifiedProducts, ...deferredShown];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-extrabold text-lg tracking-tight text-stone-900 flex items-center gap-2.5"
          >
            <img
              src="/images/brand-icon.png"
              alt={`${siteData.brandName} logo`}
              className="w-7 h-7 rounded-lg object-cover border border-stone-200"
            />
            {siteData.brandName}
          </Link>
          <div className="flex items-center gap-4 sm:gap-6 text-sm font-semibold text-stone-600">
            <Link href="/guides" className="hover:text-amber-700 transition inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-600" />
              Guides
            </Link>
            <Link href="/about" className="hover:text-stone-900 transition hidden sm:inline">
              About
            </Link>
            {siteData.pinterestUrl && (
              <a
                href={siteData.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200/80 px-3 py-1.5 rounded-full transition"
              >
                Pinterest
              </a>
            )}
            <span className="text-xs font-medium text-stone-500 hidden md:inline-flex items-center gap-1.5 pl-2 border-l border-stone-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Independent Reviews
            </span>
          </div>
        </div>
      </nav>

      <header className="bg-stone-950 text-stone-50 border-b border-stone-800">
        <div className="max-w-6xl mx-auto px-5 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-300 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              {siteData.niche}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
              {siteData.brandName}
            </h1>
            <p className="text-stone-300 text-base md:text-lg max-w-xl leading-relaxed">
              {siteData.tagline}
            </p>
          </div>

          {featured && (
            <Link
              href={`/products/${featured.slug || featured.asin}`}
              className="lg:col-span-5 bg-stone-900 border border-stone-800 rounded-3xl p-6 flex items-center gap-5 hover:border-amber-500/50 transition group"
            >
              <div className="w-28 h-28 bg-white rounded-2xl overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={featured.aiImages?.[0] || featured.image}
                  alt={featured.aiImages?.[0] && featured.aiImageAlt ? featured.aiImageAlt : featured.title}
                  className={featured.aiImages?.[0] ? "w-full h-full object-cover" : "max-h-full max-w-full object-contain p-2.5"}
                />
              </div>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  Editor&apos;s #1 Pick
                </span>
                <h2 className="font-bold text-white text-base leading-snug line-clamp-2 group-hover:text-amber-300 transition">
                  {featured.title}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-300 group-hover:text-white">
                  Read Full Review <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-10 space-y-16">
        {topRated.length > 0 && (
          <section aria-label="Top Rated by Home Cooks" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-stone-900 tracking-tight flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                Editor&apos;s Top Kitchen Picks
              </h2>
              <span className="text-xs font-medium text-stone-500">
                Curated Home &amp; Pantry Favorites · #ad
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topRated.map((item) => (
                <Link
                  key={item.asin}
                  href={`/products/${item.slug || item.asin}`}
                  className="bg-white border border-stone-200/90 rounded-2xl p-4 flex items-center gap-4 hover:border-amber-400 hover:shadow-md transition"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 shrink-0 flex items-center justify-center">
                    <img
                      src={item.aiImages?.[0] || item.image}
                      alt={item.aiImages?.[0] && item.aiImageAlt ? item.aiImageAlt : item.title}
                      className={item.aiImages?.[0] ? "w-full h-full object-cover" : "max-h-full max-w-full object-contain p-1.5"}
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      {item.badge || "Editor's Pick"}
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 line-clamp-2 leading-snug">
                      {item.title.split(/[|,(]/)[0].trim()}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <ProductDirectoryGrid products={orderedCatalog} />

        {/* Featured Value-First Kitchen Organization Guides */}
        <section aria-label="Featured Kitchen Organization Guides" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl md:text-2xl font-extrabold text-stone-900 tracking-tight flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-600" />
                Practical Kitchen Organization Guides
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Actionable storage systems and everyday space savers—paired with our top tested picks.
              </p>
            </div>
            <Link
              href="/guides"
              className="text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1 shrink-0"
            >
              View All Guides <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guidesData.guides.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col hover:border-amber-400 hover:shadow-md transition group"
              >
                <div className="aspect-[16/10] w-full bg-stone-100 overflow-hidden">
                  <img
                    src={guide.heroImage}
                    alt={guide.heroAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-stone-500">
                      <span className="text-amber-700 font-bold">{guide.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {guide.readTime}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-sm md:text-base text-stone-900 leading-snug line-clamp-2 group-hover:text-amber-700 transition">
                      {guide.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-stone-700 group-hover:text-amber-700">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <EbookPromoCard ebook={siteData.ebook} />

        {/* Editorial SEO Buying Guide */}
        <section className="bg-white border border-stone-200 rounded-3xl p-8 md:p-12 space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
            How to Choose the Best {siteData.niche} for Your Home
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm md:text-base text-stone-600 leading-relaxed">
            <div className="space-y-3">
              <h3 className="font-bold text-stone-900 text-lg">
                1. Maximize Vertical Space &amp; Clear Visibility
              </h3>
              <p>
                Deep cabinets and pantries waste valuable vertical room. Clear stackable bins, pull-out under-sink drawers, and 2-tier rotating turntables let you see every jar and bottle at a glance so nothing gets lost in the back.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-stone-900 text-lg">
                2. Keep Prep Zones Dry, Sealed &amp; Clutter-Free
              </h3>
              <p>
                Airtight Tritan and borosilicate glass containers keep dry staples fresh longer, while bamboo drawer wrap dispensers and over-the-sink drying racks free up prime countertop real estate every day.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-10 px-5 text-center text-xs text-stone-500 space-y-3">
        <p className="font-bold text-stone-800">{siteData.brandName}</p>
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
        <p className="mt-1.5 max-w-xl mx-auto">
          Disclosure: As an Amazon Associate, we earn from qualifying purchases made through links on this site (#ad).
        </p>
      </footer>
    </div>
  );
}
