import { cn } from "@/lib/cn";

// Full-bleed absolute container anchoring content within a spatial scene.
/** Wraps children in an absolutely positioned spatial anchor. */
export function SpatialAnchor({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("absolute inset-0", className)}>{children}</div>;
}
