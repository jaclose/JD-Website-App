import { cn } from "@/lib/cn";
import { HaloLayer } from "@/components/common/halo-layer";
import { SoftNoise } from "@/components/common/soft-noise";

// Decorative full-bleed backdrop combining halos, an optional grid, and noise.
/** Renders the ambient halo, grid, and noise background layer. */
export function AmbientBackdrop({
  className,
  warm = false,
  withGrid = true,
}: {
  className?: string;
  warm?: boolean;
  withGrid?: boolean;
}) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <HaloLayer className="left-[10%] top-[-10%] h-72 w-72" tone="blue" />
      <HaloLayer className="right-[-8%] top-[8%] h-64 w-64" tone="ivory" />
      <HaloLayer className="bottom-[-10%] left-[36%] h-72 w-72" tone={warm ? "gold" : "blue"} />
      {withGrid ? <div className="absolute inset-0 bg-[linear-gradient(rgba(217,226,236,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(217,226,236,0.018)_1px,transparent_1px)] bg-[size:180px_180px] opacity-20" /> : null}
      <SoftNoise />
    </div>
  );
}
