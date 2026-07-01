"use client";

import { useAnimationFrame, useMotionValue } from "framer-motion";
import type { OrbitDrift } from "@/data/types";

// Idle drift motion for hero orbit nodes when the scene is at rest.
/** Returns x/y motion values that gently drift an orbit node while enabled. */
export function useOrbitIdleMotion(drift: OrbitDrift, enabled: boolean) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useAnimationFrame((time) => {
    if (!enabled) {
      if (x.get() !== 0) x.set(0);
      if (y.get() !== 0) y.set(0);
      return;
    }

    const wave = time / 1000;
    const theta = wave * drift.speed + drift.phase;
    x.set(Math.cos(theta) * drift.amplitudeX);
    y.set(Math.sin(theta * 0.94 + drift.phase * 0.08) * drift.amplitudeY);
  });

  return { x, y };
}
