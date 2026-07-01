import Image from "next/image";
import { cn } from "@/lib/cn";
import { brandAssets } from "@/lib/brand";

// Circular brand image, either the icon or the portrait variant.
/** Renders the brand icon or portrait mark. */
export function BrandMark({
  className,
  variant = "icon",
}: {
  className?: string;
  variant?: "icon" | "portrait";
}) {
  const src = variant === "portrait" ? brandAssets.portrait : brandAssets.icon;
  const alt = variant === "portrait" ? "Jafar Dabbagh portrait medallion" : "DabbaghMed brand mark";

  return (
    <div className={cn("relative overflow-hidden rounded-full border border-border-mid/80 bg-bg-2/60", className)}>
      <Image src={src} alt={alt} fill sizes="96px" className="object-cover" />
    </div>
  );
}
