import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import siteData from "@/data/products.json";

export const metadata: Metadata = {
  title: `Privacy Policy & Affiliate Disclosure — ${siteData.brandName}`,
  description:
    "Privacy policy, cookie information, and Amazon Associates affiliate disclosure for TidyNest Kitchen Finds.",
  alternates: {
    canonical: "https://kitchen.kinfinds.com/privacy",
  },
};

export default function PrivacyPage() {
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
            <Link href="/about" className="hover:text-stone-900">About</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-12 space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            Transparency &amp; Policies
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Privacy Policy &amp; Affiliate Disclosure
          </h1>
          <p className="text-xs text-stone-500">Last Updated: December 2026</p>
        </div>

        <section className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 space-y-5 text-sm md:text-base text-stone-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-stone-900">
              Amazon Associates Affiliate Disclosure
            </h2>
            <p>
              {siteData.brandName} (kitchen.kinfinds.com) is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click an affiliate link and make a purchase, we may earn a small commission at no additional cost to you (#ad).
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-stone-900">
              Pricing &amp; Availability Notice
            </h2>
            <p>
              Product prices, Prime shipping eligibility, and stock availability on Amazon change frequently. Always check the live Amazon product listing for current pricing and details before completing a purchase.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-stone-900">
              Cookies &amp; Analytics
            </h2>
            <p>
              We do not sell personal information. Standard web analytics and third-party affiliate links (such as Amazon) may use cookies to attribute referrals and measure site performance in accordance with their own privacy policies.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-stone-900">
              Editorial Home &amp; Kitchen Disclaimer
            </h2>
            <p>
              Our guides are for general informational and educational purposes only. Always measure your cabinets, drawers, and shelves carefully before ordering organizers.
            </p>
          </div>
        </section>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-stone-600 hover:text-stone-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {siteData.brandName}
        </Link>
      </main>
    </div>
  );
}
