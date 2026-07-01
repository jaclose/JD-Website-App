import { cn } from "@/lib/cn";

// Subtle noise texture overlay used to add grain to surfaces.
/** Renders the soft noise overlay. */
export function SoftNoise({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("noise-overlay pointer-events-none absolute inset-0", className)} />;
}
