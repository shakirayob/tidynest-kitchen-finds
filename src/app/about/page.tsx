import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import siteData from "@/data/products.json";

export const metadata: Metadata = {
  title: `About Us — ${siteData.brandName}`,
  description:
    "Learn how TidyNest Kitchen Finds researches, curates, and reviews practical pantry, fridge, under-sink, and drawer organization essentials.",
  alternates: {
    canonical: "https://kitchen.kinfinds.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <nav className="bg-white/85 backdrop-blur-md border-b border-stone-200/80 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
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
          <div className="flex items-center gap-4 text-sm font-semibold text-stone-600">
            <Link href="/" className="hover:text-stone-900">Catalog</Link>
            <Link href="/guides" className="hover:text-stone-900">Guides</Link>
            <Link href="/about" className="text-amber-700 font-bold">About</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-12 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5" />
            About {siteData.brandName}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Practical, Clutter-Free Kitchen &amp; Pantry Organization
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
            {siteData.brandName} is an independent home kitchen organization resource built for busy cooks and small-space apartments. We focus on solving everyday kitchen headaches—from overflowing pantries and messy under-sink cabinets to tangled wrap drawers and crowded countertops.
          </p>
        </div>

        <section className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            How We Curate Products &amp; Guides
          </h2>
          <ul className="space-y-3 text-sm md:text-base text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Problem-First Research:</strong> Every guide starts with real kitchen storage challenges (wasted vertical cabinet space, stale dry goods, wet sink clutter) before recommending any organizer.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Material &amp; Durability Standards:</strong> We prioritize BPA-free Tritan, borosilicate glass, natural bamboo, rustproof stainless steel, and smooth-gliding pull-out hardware.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Transparent Affiliate Support:</strong> As an Amazon Associate, we earn from qualifying purchases (#ad) at zero extra cost to readers, which keeps our guides free.</span>
            </li>
          </ul>
        </section>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-stone-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {siteData.brandName}
        </Link>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-8 px-5 text-center text-xs text-stone-500 space-y-2">
        <div className="flex items-center justify-center gap-5 font-semibold text-stone-700">
          <Link href="/" className="hover:text-stone-900">Catalog</Link>
          <Link href="/guides" className="hover:text-stone-900">Guides</Link>
          <Link href="/privacy" className="hover:text-stone-900">Privacy &amp; Disclosure</Link>
        </div>
        <p>© 2026 {siteData.brandName}. All rights reserved.</p>
      </footer>
    </div>
  );
}
