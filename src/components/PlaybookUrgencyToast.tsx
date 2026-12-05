"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export type ToastEbookConfig = {
  title?: string;
  priceLabel?: string;
  gumroadUrl?: string;
  coverImage?: string;
};

const READERS = [
  { name: "Hannah M.", city: "Austin, TX" },
  { name: "Daniel R.", city: "Seattle, WA" },
  { name: "Claire T.", city: "Toronto, ON" },
  { name: "Marcus L.", city: "Chicago, IL" },
  { name: "Priya S.", city: "San Jose, CA" },
  { name: "Olivia K.", city: "Denver, CO" },
  { name: "Ethan B.", city: "Portland, OR" },
  { name: "Maya W.", city: "Brooklyn, NY" },
  { name: "Liam C.", city: "Vancouver, BC" },
  { name: "Sofia G.", city: "San Diego, CA" },
  { name: "Noah P.", city: "Boston, MA" },
  { name: "Chloe H.", city: "Minneapolis, MN" },
  { name: "Lucas D.", city: "Atlanta, GA" },
  { name: "Amelia N.", city: "London, UK" },
  { name: "Mason J.", city: "Phoenix, AZ" },
  { name: "Zoe F.", city: "Melbourne, AU" },
  { name: "Caleb V.", city: "Raleigh, NC" },
  { name: "Nora E.", city: "Madison, WI" },
];

const ACTIONS = [
  { tag: "📖 Free Preview", verb: "opened the 10-page flipbook", isPurchase: false },
  { tag: "📖 Free Preview", verb: "is reading the free sample", isPurchase: false },
  { tag: "📖 Free Preview", verb: "claimed the 10-page preview", isPurchase: false },
  { tag: "✨ Playbook Unlocked", verb: "unlocked the 5-ch. playbook", isPurchase: true },
];

const TIMES = ["2m ago", "4m ago", "7m ago", "11m ago", "16m ago", "23m ago"];

function buildEvent(seed: number, step: number) {
  const rIdx = (seed + step * 5) % READERS.length;
  const aIdx = (seed + step * 3) % ACTIONS.length;
  const tIdx = (seed + step * 2) % TIMES.length;
  return {
    reader: READERS[rIdx],
    action: ACTIONS[aIdx],
    time: TIMES[tIdx],
  };
}

export function PlaybookUrgencyToast({ ebook }: { ebook?: ToastEbookConfig | null }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [event, setEvent] = useState(() => buildEvent(0, 0));

  useEffect(() => {
    if (!ebook?.gumroadUrl || !ebook?.title) return;
    try {
      if (sessionStorage.getItem("kinfinds_toast_dismissed") === "1") {
        setDismissed(true);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const daySeed = Math.floor(Date.now() / 86400000);
    const sessionSeed = daySeed + Math.floor(Math.random() * READERS.length);
    let step = 0;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let cycleTimer: ReturnType<typeof setTimeout> | undefined;

    const showOnce = () => {
      if (step >= 4) return;
      setEvent(buildEvent(sessionSeed, step));
      step += 1;
      setVisible(true);

      hideTimer = setTimeout(() => {
        setVisible(false);
        if (step < 4) {
          cycleTimer = setTimeout(showOnce, 24000);
        }
      }, 6000);
    };

    const initialTimer = setTimeout(showOnce, 3500);

    return () => {
      clearTimeout(initialTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (cycleTimer) clearTimeout(cycleTimer);
    };
  }, [ebook]);

  if (dismissed || !visible || !ebook?.gumroadUrl || !ebook?.title) return null;

  const dismiss = () => {
    setDismissed(true);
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
      className="fixed bottom-20 sm:bottom-5 left-4 right-4 sm:right-auto sm:max-w-[330px] z-40 bg-[#1c1917] text-[#faf8f5] border border-[#3f3a34] hover:border-amber-500/70 rounded-2xl shadow-2xl transition animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <a
        href={ebook.gumroadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 p-3 pr-9 cursor-pointer group"
      >
        <img
          src={ebook.coverImage || "/images/playbook-cover.jpg"}
          alt={ebook.title}
          className="w-10 h-14 rounded-lg object-cover shrink-0 border border-stone-700"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
            {event.action.tag} · {event.time}
          </p>
          <p className="text-xs font-bold text-white leading-snug mt-0.5 truncate">
            {event.reader.name} ({event.reader.city})
          </p>
          <p className="text-[11px] text-stone-300 leading-tight truncate">
            {event.action.verb}
          </p>
          <span className="inline-block text-[11px] font-bold text-amber-200 group-hover:text-amber-100 underline mt-1">
            Tap for free preview →
          </span>
        </div>
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notification"
        className="absolute top-2 right-2 text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800/80 transition"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
