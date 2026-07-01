"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

type ParallaxState = {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
};

const INITIAL_STATE: ParallaxState = {
  x: 0,
  y: 0,
  normalizedX: 0,
  normalizedY: 0,
};

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

const SCENE_STYLE = {
  "--scene-parallax-x": "0px",
  "--scene-parallax-y": "0px",
  "--scene-normalized-x": "0",
  "--scene-normalized-y": "0",
  "--scene-rotate-x": "0deg",
  "--scene-rotate-y": "0deg",
} as CSSProperties;

// Pointer-driven parallax that eases scene CSS variables for layered depth.
/** Tracks pointer movement and returns handlers plus per-layer parallax styles. */
export function useParallaxField(enabled = true) {
  const reducedMotion = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const currentRef = useRef(INITIAL_STATE);
  const targetRef = useRef(INITIAL_STATE);

  const isInteractive = enabled && !reducedMotion;

  const applySceneVariables = useCallback((state: ParallaxState) => {
    if (!ref.current) return;

    ref.current.style.setProperty("--scene-parallax-x", `${state.x.toFixed(3)}px`);
    ref.current.style.setProperty("--scene-parallax-y", `${state.y.toFixed(3)}px`);
    ref.current.style.setProperty("--scene-normalized-x", state.normalizedX.toFixed(4));
    ref.current.style.setProperty("--scene-normalized-y", state.normalizedY.toFixed(4));
    ref.current.style.setProperty("--scene-rotate-x", `${(state.normalizedY * -1.8).toFixed(3)}deg`);
    ref.current.style.setProperty("--scene-rotate-y", `${(state.normalizedX * 2.2).toFixed(3)}deg`);
  }, []);

  const updateTarget = useCallback((clientX: number, clientY: number) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const normalizedX = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const normalizedY = ((clientY - rect.top) / rect.height - 0.5) * 2;

    targetRef.current = {
      x: clamp(normalizedX) * 18,
      y: clamp(normalizedY) * 14,
      normalizedX: clamp(normalizedX),
      normalizedY: clamp(normalizedY),
    };
  }, []);

  useEffect(() => {
    if (!isInteractive) {
      currentRef.current = INITIAL_STATE;
      targetRef.current = INITIAL_STATE;
      applySceneVariables(INITIAL_STATE);
      return;
    }

    const tick = () => {
      const next = {
        x: currentRef.current.x + (targetRef.current.x - currentRef.current.x) * 0.08,
        y: currentRef.current.y + (targetRef.current.y - currentRef.current.y) * 0.08,
        normalizedX:
          currentRef.current.normalizedX +
          (targetRef.current.normalizedX - currentRef.current.normalizedX) * 0.08,
        normalizedY:
          currentRef.current.normalizedY +
          (targetRef.current.normalizedY - currentRef.current.normalizedY) * 0.08,
      };

      currentRef.current = next;
      applySceneVariables(next);
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [applySceneVariables, isInteractive]);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isInteractive) return;
      updateTarget(event.clientX, event.clientY);
    },
    [isInteractive, updateTarget],
  );

  const onPointerLeave = useCallback(() => {
    targetRef.current = INITIAL_STATE;
  }, []);

  const layerStyle = useCallback(
    (intensity: number, scale = 1) => {
      const ratio = Number((intensity / 18).toFixed(4));

      if (!isInteractive) {
        return {
          transform: `translate3d(0px, 0px, 0px) scale(${scale})`,
        };
      }

      return {
        transform: `translate3d(calc(var(--scene-parallax-x, 0px) * ${ratio}), calc(var(--scene-parallax-y, 0px) * ${ratio}), 0px) scale(${scale})`,
        willChange: "transform",
      };
    },
    [isInteractive],
  );

  return useMemo(
    () => ({
      ref,
      isInteractive,
      reducedMotion,
      sceneStyle: SCENE_STYLE,
      onPointerMove,
      onPointerLeave,
      layerStyle,
    }),
    [isInteractive, layerStyle, onPointerLeave, onPointerMove, reducedMotion],
  );
}
