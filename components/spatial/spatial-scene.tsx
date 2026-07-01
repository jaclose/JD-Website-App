"use client";

import { createContext, useContext } from "react";
import { cn } from "@/lib/cn";
import { useParallaxField } from "@/hooks/use-parallax-field";

type SpatialSceneContextValue = ReturnType<typeof useParallaxField>;

const SpatialSceneContext = createContext<SpatialSceneContextValue | null>(null);

// Parallax scene provider that shares pointer state with nested spatial layers.
/** Provides the parallax field context and renders the scene container. */
export function SpatialScene({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const parallax = useParallaxField(true);

  return (
    <SpatialSceneContext.Provider value={parallax}>
      <div
        ref={parallax.ref}
        className={cn("spatial-perspective relative isolate [transform-style:preserve-3d]", className)}
        onPointerMove={parallax.onPointerMove}
        onPointerLeave={parallax.onPointerLeave}
        style={parallax.sceneStyle}
      >
        {children}
      </div>
    </SpatialSceneContext.Provider>
  );
}

/** Returns the enclosing spatial scene's parallax context. */
export function useSpatialScene() {
  const context = useContext(SpatialSceneContext);

  if (!context) {
    throw new Error("useSpatialScene must be used within SpatialScene");
  }

  return context;
}
