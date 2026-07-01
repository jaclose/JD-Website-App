import { cn } from "@/lib/cn";
import { brandCopy } from "@/lib/brand";
import { BrandMark } from "@/components/brand/brand-mark";
import { Wordmark } from "@/components/brand/wordmark";

// Combined brand mark, wordmark, and name used in the header and footer.
/** Renders the full brand lockup. */
export function BrandLockup({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <BrandMark className={compact ? "h-10 w-10" : "h-12 w-12"} />
      <div className="min-w-0">
        <Wordmark />
        <p className="mt-1 text-[0.68rem] uppercase tracking-[0.28em] text-text-faint">
          {brandCopy.name}
        </p>
      </div>
    </div>
  );
}
