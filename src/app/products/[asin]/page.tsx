import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Quote,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import siteData from "@/data/products.json";
import {
  FaqAccordion,
  UseCaseSwitcher,
} from "@/components/ProductInteractiveSections";

type ProductRecord = (typeof siteData.products)[number] & {
  aiImageAlt?: string;
  heroBullets?: string[];
  rating?: number;
  reviewCount?: number;
  boughtPastMonth?: string;
  primeEligible?: boolean;
  problemVsSolution?: {
    typicalLabel: string;
    typicalPainPoints: string[];
    pickLabel: string;
    whyThisWorks: string[];
  };
  useCaseTabs?: Array<{
    tabLabel: string;
    eyebrow: string;
    title: string;
    description: string;
  }>;
  buyerHighlights?: Array<{
    quote: string;
    tag: string;
    stars: number;
  }>;
};

function findProduct(slugOrAsin: string): ProductRecord | undefined {
  const key = slugOrAsin.toLowerCase();
  return (siteData.products as ProductRecord[]).find(
    (p) =>
      (p.slug && p.slug.toLowerCase() === key) ||
      p.asin.toLowerCase() === key
  );
}

export function generateStaticParams() {
  return siteData.products.map((p) => ({ asin: p.slug || p.asin }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ asin: string }>;
}): Promise<Metadata> {
  const { asin } = await params;
  const product = findProduct(asin);
  if (!product) return { title: siteData.brandName };

  const desc = product.reviewSummary || product.features[0] || siteData.tagline;
  const canonicalSlug = product.slug || product.asin;
  const ogImg = product.aiImages?.[0]
    ? `https://kitchen.kinfinds.com${product.aiImages[0]}`
    : product.image;

  return {
    title: `${product.title} — Honest Review & Buyer Highlights | ${siteData.brandName}`,
    description: desc.slice(0, 155),
    alternates: {
      canonical: `https://kitchen.kinfinds.com/products/${canonicalSlug}`,
    },
    openGraph: {
      type: "article",
      siteName: siteData.brandName,
      url: `https://kitchen.kinfinds.com/products/${canonicalSlug}`,
      title: product.title,
      description: desc.slice(0, 155),
      authors: [siteData.brandName],
      images: ogImg
        ? [{ url: ogImg, alt: product.aiImageAlt || product.title }]
        : [],
    },
  };
}

export default async function ProductSeoPage({
  params,
}: {
  params: Promise<{ asin: string }>;
}) {
  const { asin } = await params;
  const product = findProduct(asin);
  if (!product) notFound();

  const related = (siteData.products as ProductRecord[])
    .filter((p) => p.asin !== product.asin)
    .slice(0, 3);

  const hasAiHero = Boolean(product.aiImages && product.aiImages.length > 0);
  const heroSrc = hasAiHero ? product.aiImages![0] : product.image;
  const heroAlt =
    hasAiHero && product.aiImageAlt ? product.aiImageAlt : product.title;
  const shortTitle = product.title.split(/[|,(]/)[0].trim();

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: hasAiHero
      ? `https://kitchen.kinfinds.com${product.aiImages![0]}`
      : product.image,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    description: product.reviewSummary || product.features.join(" "),
    sku: product.asin,
  };

  const faqJsonLd =
    product.faqs && product.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: product.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col pb-24 sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Sticky Top Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-stone-900 hover:text-amber-700 transition truncate"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 text-amber-600" />
              <img
                src="/images/brand-icon.png"
                alt={`${siteData.brandName} logo`}
                className="w-6 h-6 rounded-md object-cover border border-stone-200 shrink-0"
              />
              <span className="truncate">{siteData.brandName}</span>
            </Link>
            <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-stone-100 text-stone-600">
              #ad · Amazon Associate
            </span>
          </div>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="hidden sm:inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-xs transition shrink-0"
          >
            Check on Amazon
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-8 md:py-12 space-y-12">
        {/* Benefit-Led Hero */}
        <article className="bg-white border border-stone-200/90 rounded-3xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 md:p-10 lg:p-12 flex flex-col justify-between space-y-6 order-last lg:order-first">
            <div className="space-y-4">
              {/* Evergreen Social Proof Pills */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 bg-amber-100/90 text-amber-950 px-3 py-1 rounded-full">
                  🔥 High Demand Pick
                </span>
                <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-900 px-3 py-1 rounded-full">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  Verified Buyer Favorite
                </span>
                {product.primeEligible && (
                  <span className="inline-flex items-center gap-1 bg-emerald-100/80 text-emerald-900 px-3 py-1 rounded-full">
                    ✓ Prime Eligible
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  {product.brand || "Featured"} · {product.category || siteData.niche}
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
                  {shortTitle}
                </h1>
                <p className="text-base text-stone-600 leading-relaxed">
                  {product.reviewSummary || product.features[0]}
                </p>
              </div>

              {/* 3 Concise Checkmark Feature Bullets */}
              <ul className="space-y-2.5 pt-1">
                {(product.heroBullets || product.features.slice(0, 3)).map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-stone-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold py-4 px-6 rounded-2xl text-base shadow-md transition"
              >
                Check Today&apos;s Price on Amazon
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-xs text-stone-500 text-center">
                Check live stock, bundle options &amp; Prime shipping · #ad As an Amazon Associate I earn from qualifying purchases.
              </p>
            </div>
          </div>

          {/* Right Column (First on Mobile): 1:1 AI Lifestyle Photo + Official Packshot Strip */}
          <div className="lg:col-span-5 bg-[#FAF7F2]/60 p-5 md:p-8 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-l border-stone-200/70 order-first lg:order-last">
            <figure className="space-y-2">
              <div
                className={`relative rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-xs aspect-square ${
                  hasAiHero ? "" : "p-8 flex items-center justify-center"
                }`}
              >
                <img
                  src={heroSrc}
                  alt={heroAlt}
                  className={
                    hasAiHero
                      ? "w-full h-full object-cover"
                      : "max-h-full max-w-full object-contain"
                  }
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-stone-900/90 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>
              <figcaption className="text-xs text-stone-500 leading-snug px-1">
                {hasAiHero
                  ? `${shortTitle} — Real-home lifestyle preview`
                  : shortTitle}
              </figcaption>
            </figure>

            {/* Official Amazon Product Reference Thumbnail */}
            {hasAiHero && (
              <div className="bg-white border border-stone-200 rounded-2xl p-3.5 flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-xl bg-white border border-stone-100 p-1.5 shrink-0 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={`${shortTitle} official Amazon product packaging`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    Official Packaging Reference
                  </p>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-snug">
                    Look for this exact pack when verifying options on Amazon.
                  </p>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Problem vs Solution Comparison Card */}
        {product.problemVsSolution && (
          <section className="bg-white border border-stone-200/90 rounded-3xl p-7 md:p-10 shadow-sm space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                Why Most Alternatives Fall Short (And Why This Works)
              </h2>
              <p className="text-sm text-stone-600">
                A side-by-side look at common frustrations vs. what sets {shortTitle} apart.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 space-y-3.5">
                <h3 className="font-bold text-stone-700 text-sm uppercase tracking-wider">
                  {product.problemVsSolution.typicalLabel}
                </h3>
                <ul className="space-y-2.5">
                  {product.problemVsSolution.typicalPainPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-stone-600 leading-relaxed"
                    >
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6 space-y-3.5">
                <h3 className="font-bold text-amber-950 text-sm uppercase tracking-wider">
                  {product.problemVsSolution.pickLabel}
                </h3>
                <ul className="space-y-2.5">
                  {product.problemVsSolution.whyThisWorks.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-stone-900 font-medium leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Interactive 3-Tab Use-Case Switcher */}
        {product.useCaseTabs && product.useCaseTabs.length > 0 && (
          <UseCaseSwitcher
            tabs={product.useCaseTabs}
            affiliateUrl={product.affiliateUrl}
          />
        )}

        {/* Paraphrased Verified Buyer Highlights */}
        {product.buyerHighlights && product.buyerHighlights.length > 0 && (
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                  What Verified Home Cooks Highlight
                </h2>
                <p className="text-sm text-stone-600 mt-1">
                  Editorial summary of recurring feedback from kitchen &amp; pantry shoppers on Amazon.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white border border-stone-200 px-3.5 py-1.5 rounded-full text-stone-800 self-start">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                Verified Buyer Favorite
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {product.buyerHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-stone-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: item.stars }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                          />
                        ))}
                      </div>
                      <Quote className="w-4 h-4 text-stone-300" />
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider pt-2 border-t border-stone-100">
                    {item.tag}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Expandable FAQ Accordion */}
        {product.faqs && product.faqs.length > 0 && (
          <FaqAccordion faqs={product.faqs} />
        )}

        {/* Bottom Dark CTA Banner */}
        <section className="bg-stone-900 text-stone-50 rounded-3xl p-8 md:p-12 text-center space-y-5 shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
            {product.badge || "AMAZON FAVORITE"} · CHECK LIVE RATINGS ON AMAZON
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight max-w-2xl mx-auto">
            Ready to Upgrade Your Kitchen Storage?
          </h2>
          <p className="text-sm md:text-base text-stone-300 max-w-xl mx-auto">
            Check live availability, Prime delivery dates, and current multi-pack deals directly on Amazon.
          </p>
          <div className="pt-2">
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold py-4 px-8 rounded-2xl text-sm md:text-base shadow-lg transition"
            >
              Check Today&apos;s Price on Amazon
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[11px] text-stone-400">
            <ShieldCheck className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-emerald-400" />
            #ad · As an Amazon Associate I earn from qualifying purchases.
          </p>
        </section>

        {/* Related Picks */}
        <section className="space-y-5 pt-2">
          <h2 className="text-lg font-extrabold text-stone-900">
            More Top-Rated {siteData.niche} Picks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((item) => {
              const relAi = Boolean(item.aiImages && item.aiImages.length > 0);
              return (
                <Link
                  key={item.asin}
                  href={`/products/${item.slug || item.asin}`}
                  className="bg-white border border-stone-200 rounded-2xl p-4 hover:shadow-md transition flex items-center gap-4"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-50 shrink-0 flex items-center justify-center">
                    <img
                      src={relAi ? item.aiImages![0] : item.image}
                      alt={relAi && item.aiImageAlt ? item.aiImageAlt : item.title}
                      className={
                        relAi
                          ? "w-full h-full object-cover"
                          : "max-h-full max-w-full object-contain p-1.5"
                      }
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    {item.badge && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {item.badge}
                      </span>
                    )}
                    <div className="font-bold text-sm text-stone-900 line-clamp-2 leading-snug">
                      {item.title.split(/[|,(]/)[0].trim()}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-8 px-5 text-center text-xs text-stone-500">
        <p className="font-bold text-stone-800">{siteData.brandName} · #ad #affiliate</p>
        <p className="mt-1.5">
          As an Amazon Associate I earn from qualifying purchases.
        </p>
      </footer>

      {/* Mobile-Only Sticky Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-stone-900 truncate">
            {shortTitle}
          </p>
          <p className="text-[11px] text-stone-600 font-semibold truncate">
            Check live price &amp; ratings · #ad
          </p>
        </div>
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="shrink-0 bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs px-4 py-2.5 rounded-xl inline-flex items-center gap-1 shadow-xs"
        >
          Check on Amazon
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
