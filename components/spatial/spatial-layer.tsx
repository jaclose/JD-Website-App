"use client";

import { cn } from "@/lib/cn";
import { depthScales, depthZ, parallaxIntensity, type SpatialDepth } from "@/lib/spatial";
import { useSpatialScene } from "@/components/spatial/spatial-scene";

// Depth-positioned layer that applies parallax transform based on its depth.
/** Wraps children in a parallax-driven layer at the given depth. */
export function SpatialLayer({
  children,
  className,
  depth,
  intensity,
  scale,
  allowPointerEvents = false,
}: {
  children: React.ReactNode;
  className?: string;
  depth: SpatialDepth;
  intensity?: number;
  scale?: number;
  allowPointerEvents?: boolean;
}) {
  const { layerStyle } = useSpatialScene();
  const finalScale = scale ?? depthScales[depth];

  return (
    <div
      className={cn(
        "absolute inset-0 transition-transform duration-300 ease-[var(--ease-standard)] [transform-style:preserve-3d]",
        !allowPointerEvents && "pointer-events-none",
        className,
      )}
      style={{
        ...layerStyle(intensity ?? parallaxIntensity[depth], finalScale),
        zIndex: depthZ[depth],
      }}
    >
      {children}
    </div>
  );
}
