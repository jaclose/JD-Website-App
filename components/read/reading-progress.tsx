"use client";

import { useEffect, useState } from "react";

// Sticky reading-progress rail with save, share, and listen actions.
/** Renders a scroll-linked reading progress indicator. */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = height <= 0 ? 0 : (window.scrollY / height) * 100;
      setProgress(Math.min(100, Math.max(0, nextProgress)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="hidden xl:block">
      <div className="sticky top-28 space-y-4">
        <div className="rounded-full border border-white/10 bg-white/[0.03] p-2">
          <div className="h-40 w-2 overflow-hidden rounded-full bg-white/5">
            <div
              className="w-full rounded-full bg-brass transition-[height] duration-300"
              style={{ height: `${progress}%` }}
            />
          </div>
        </div>
        <div className="grid gap-2 text-xs uppercase tracking-[0.2em] text-parchment/42">
          <button type="button" className="text-left transition hover:text-parchment/75">
            Save
          </button>
          <button type="button" className="text-left transition hover:text-parchment/75">
            Share
          </button>
          <button type="button" className="text-left transition hover:text-parchment/75">
            Listen
          </button>
        </div>
      </div>
    </div>
  );
}
