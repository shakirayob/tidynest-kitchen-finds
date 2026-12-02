"use client";

import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";

export type ToastEbookConfig = {
  title?: string;
  priceLabel?: string;
  gumroadUrl?: string;
};

export function PlaybookUrgencyToast({ ebook }: { ebook?: ToastEbookConfig | null }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ebook?.gumroadUrl || !ebook?.title) return;
    try {
      if (sessionStorage.getItem("kinfinds_toast_dismissed") === "1") return;
    } catch {
      // ignore storage errors
    }
    const timer = setTimeout(() => setVisible(true), 2200);
    return () => clearTimeout(timer);
  }, [ebook]);

  if (!visible || !ebook?.gumroadUrl || !ebook?.title) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem("kinfinds_toast_dismissed", "1");
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 sm:bottom-5 left-4 right-4 sm:right-auto sm:max-w-sm z-40 bg-stone-950 text-stone-50 border border-stone-700/90 rounded-2xl p-3.5 shadow-xl flex items-start gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0 mt-0.5">
        <Sparkles className="w-4 h-4 text-amber-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
          Launch Intro Price · {ebook.priceLabel || "$4.99"}
        </p>
        <p className="text-xs font-bold text-white leading-snug mt-0.5 line-clamp-2">
          {ebook.title} (5-Chapter PDF + EPUB)
        </p>
        <a
          href={ebook.gumroadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-[11px] font-bold text-amber-300 hover:text-amber-200 underline mt-1"
        >
          Read 10% Free Sample / Get Playbook →
        </a>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss playbook offer"
        className="text-stone-400 hover:text-white p-1 -mr-1 -mt-1 shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
