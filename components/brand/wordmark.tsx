import { brandCopy } from "@/lib/brand";

// Brand wordmark rendered as display-font text; pairs with the separate BrandMark
// so the lockup shows a single icon plus the name (the wordmark PNG bakes in its
// own icon, which would otherwise duplicate the mark).
/** Renders the DabbaghMed wordmark as display-font text. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`font-display text-[1.55rem] leading-none tracking-[-0.02em] text-text-strong ${className ?? ""}`}
    >
      {brandCopy.house}
    </span>
  );
}
