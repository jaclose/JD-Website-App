import { cn } from "@/lib/cn";

// Soft circular glow placed behind brand marks and medallions.
/** Renders the brand halo glow. */
export function BrandHalo({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(127,168,217,0.2),rgba(127,168,217,0))] blur-2xl",
        className,
      )}
    />
  );
}
