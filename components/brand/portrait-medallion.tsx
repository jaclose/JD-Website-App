import { cn } from "@/lib/cn";
import { BrandHalo } from "@/components/brand/brand-halo";
import { BrandMark } from "@/components/brand/brand-mark";

// Portrait brand mark framed with a halo for hero and about sections.
/** Renders the portrait medallion with its halo. */
export function PortraitMedallion({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-32 w-32", className)}>
      <BrandHalo className="inset-2" />
      <BrandMark variant="portrait" className="relative h-full w-full border-accent-gold/20" />
    </div>
  );
}
