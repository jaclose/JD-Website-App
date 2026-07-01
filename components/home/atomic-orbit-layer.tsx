"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { HeroOrbitNode, HeroOrbitPath, HeroOrbitPathId, HeroOrbitPlane } from "@/data/types";
import {
  HeroOrbitNode as OrbitNode,
  type PositionedHeroOrbitNode,
} from "@/components/home/hero-orbit-node";
import { cn } from "@/lib/cn";
import { buildOrbitPath, projectOrbitPoint, resolveOrbitPlaneOrder, type OrbitCenter } from "@/lib/hero-orbit";

type AtomicOrbitLayerProps = {
  center: OrbitCenter;
  viewBox: { width: number; height: number };
  nodes: HeroOrbitNode[];
  paths: HeroOrbitPath[];
  activeNodeId?: string;
  activePathId?: HeroOrbitPathId;
  activeStroke?: string;
  className?: string;
  reducedMotion: boolean;
  plane?: HeroOrbitPlane | "all";
  renderPaths?: boolean;
  renderNodes?: boolean;
  transitionNodeId?: string | null;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onSelect: (node: PositionedHeroOrbitNode) => void;
};

const pathStrokeByPlane = {
  back: "rgba(150,183,220,0.16)",
  front: "rgba(220,230,242,0.18)",
} as const;

const nodeDepthOrder = {
  mid: 0,
  near: 1,
} as const;

// Animated SVG layer that renders orbit paths and their positioned nodes.
/** Renders orbit paths and node markers with hover, select, and plane filtering. */
export function AtomicOrbitLayer({
  center,
  viewBox,
  nodes,
  paths,
  activeNodeId,
  activePathId,
  activeStroke,
  className,
  reducedMotion,
  plane = "all",
  renderPaths = true,
  renderNodes = true,
  transitionNodeId = null,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: AtomicOrbitLayerProps) {
  const pathShapes = useMemo(
    () =>
      [...paths]
        .sort((left, right) => resolveOrbitPlaneOrder(left.plane) - resolveOrbitPlaneOrder(right.plane))
        .map((path) => ({
          ...path,
          d: buildOrbitPath(path, center, path.id === "primary" ? 96 : 64),
        })),
    [center, paths],
  );

  const positionedNodes = useMemo<PositionedHeroOrbitNode[]>(
    () =>
      nodes.map((node) => {
        const path = paths.find((item) => item.id === node.orbitId);

        if (!path) {
          throw new Error(`Missing orbit path for node "${node.id}"`);
        }

        const point = projectOrbitPoint(path, node.angle, center);

        return {
          ...node,
          position: {
            xPercent: (point.x / viewBox.width) * 100,
            yPercent: (point.y / viewBox.height) * 100,
          },
        };
      }),
    [center, nodes, paths, viewBox.height, viewBox.width],
  );

  const filteredPaths = pathShapes.filter((path) => plane === "all" || path.plane === plane);
  const filteredNodes = [...positionedNodes]
    .filter((node) => plane === "all" || node.plane === plane)
    .sort((left, right) => nodeDepthOrder[left.depth] - nodeDepthOrder[right.depth]);

  return (
    <div className={cn("absolute inset-0", className)}>
      {renderPaths ? (
        <motion.svg
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
          fill="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          {filteredPaths.map((path, index) => (
            <g key={`${path.plane}-${path.id}`}>
              <motion.path
                d={path.d}
                stroke={path.plane === "front" ? pathStrokeByPlane.front : pathStrokeByPlane.back}
                strokeWidth={path.strokeWidth}
                strokeOpacity={activePathId === path.id ? Math.min(path.opacity + 0.14, 0.34) : path.opacity}
                strokeDasharray={path.dashArray}
                strokeLinecap="round"
                initial={{ pathLength: 0.96, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: path.plane === "front" ? 1.16 : 1.12,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={path.d}
                stroke={path.plane === "front" ? "rgba(246,241,232,0.18)" : "rgba(214,227,243,0.14)"}
                strokeWidth={Math.max(path.strokeWidth - 0.34, 0.46)}
                strokeOpacity={activePathId === path.id ? 0.42 : 0.2}
                strokeDasharray={path.dashArray}
                strokeLinecap="round"
                initial={{ pathLength: 0.96, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: path.plane === "front" ? 1.18 : 1.14,
                  delay: index * 0.08 + 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              {activePathId === path.id ? (
                <motion.path
                  d={path.d}
                  stroke={activeStroke ?? "rgba(214,227,243,0.54)"}
                  strokeWidth={path.strokeWidth + 0.18}
                  strokeOpacity={0.66}
                  strokeDasharray={path.dashArray}
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                />
              ) : null}
            </g>
          ))}

          {renderNodes
            ? filteredNodes.map((node) => (
                <circle
                  key={`marker-${node.id}`}
                  cx={(node.position.xPercent / 100) * viewBox.width}
                  cy={(node.position.yPercent / 100) * viewBox.height}
                  r={node.secondary ? 2.75 : 3.25}
                  fill={node.accent === "gold" ? "rgba(236,214,164,0.76)" : "rgba(214,227,243,0.72)"}
                  fillOpacity={node.secondary ? 0.5 : 0.72}
                  opacity={activeNodeId === node.id ? 1 : 0.84}
                />
              ))
            : null}
        </motion.svg>
      ) : null}

      {renderNodes
        ? filteredNodes.map((node) => (
            <OrbitNode
              key={node.id}
              node={node}
              active={activeNodeId === node.id}
              transitioning={transitionNodeId !== null && transitionNodeId !== node.id}
              reducedMotion={reducedMotion}
              onHoverStart={onHoverStart}
              onHoverEnd={onHoverEnd}
              onSelect={onSelect}
            />
          ))
        : null}
    </div>
  );
}
