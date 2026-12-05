import { BookMarked, CheckCircle2, ExternalLink } from "lucide-react";

export type EbookConfig = {
  title?: string;
  subtitle?: string;
  priceLabel?: string;
  gumroadUrl?: string;
  chapters?: string[];
  coverImage?: string;
};

export function EbookPromoCard({ ebook }: { ebook?: EbookConfig | null }) {
  if (!ebook || !ebook.gumroadUrl || !ebook.title) return null;

  const coverSrc = ebook.coverImage || "/images/playbook-cover.jpg";

  return (
    <section
      aria-label="Digital Playbook"
      className="bg-gradient-to-br from-amber-50 via-white to-stone-50 border border-amber-200/80 rounded-3xl p-6 md:p-8 lg:p-10 shadow-xs"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 md:gap-7 flex-1 min-w-0">
          <a
            href={ebook.gumroadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-28 sm:w-32 md:w-36 aspect-[2/3] rounded-2xl overflow-hidden border border-amber-200/90 shadow-md bg-white shrink-0 hover:scale-[1.02] transition duration-200 self-start sm:self-center"
          >
            <img
              src={coverSrc}
              alt={`${ebook.title} playbook cover`}
              className="w-full h-full object-cover"
            />
          </a>

          <div className="space-y-3 min-w-0 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider">
              <BookMarked className="w-3.5 h-3.5" />
              Digital Playbook · Instant PDF Download
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight">
              {ebook.title}
            </h2>
            {ebook.subtitle && (
              <p className="text-sm md:text-base text-stone-600 leading-relaxed">
                {ebook.subtitle}
              </p>
            )}
            {ebook.chapters && ebook.chapters.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs font-medium text-stone-700">
                {ebook.chapters.slice(0, 5).map((ch, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
          <a
            href={ebook.gumroadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-700 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition shadow-sm"
          >
            <span>Get Playbook on Gumroad{ebook.priceLabel ? ` (${ebook.priceLabel})` : ""}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <span className="text-[11px] text-stone-500 font-medium">
            Instant PDF access · Secure Gumroad checkout
          </span>
        </div>
      </div>
    </section>
  );
}
