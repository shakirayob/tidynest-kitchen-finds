"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export type ToastEbookConfig = {
  title?: string;
  priceLabel?: string;
  gumroadUrl?: string;
  coverImage?: string;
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
    const timer = setTimeout(() => setVisible(true), 1800);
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
      className="fixed bottom-20 sm:bottom-5 left-4 right-4 sm:right-auto sm:max-w-[340px] z-40 bg-[#1c1917] text-[#faf8f5] border border-[#3f3a34] rounded-2xl p-3 shadow-2xl flex items-center gap-3"
    >
      <img
        src={ebook.coverImage || "/images/playbook-cover.jpg"}
        alt={ebook.title}
        className="w-11 h-16 rounded-lg object-cover shrink-0 border border-stone-700"
      />
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
          ⚡ Launch Price · {ebook.priceLabel || "$4.99"}
        </p>
        <p className="text-xs font-extrabold text-white leading-snug mt-0.5 line-clamp-2">
          {ebook.title} (5-Ch. PDF + EPUB)
        </p>
        <a
          href={ebook.gumroadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-[11px] font-bold text-amber-200 hover:text-amber-100 underline mt-1"
        >
          Free 5-Page Flipbook / Get Playbook →
        </a>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss playbook offer"
        className="text-stone-400 hover:text-white p-1 -mt-8 shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
