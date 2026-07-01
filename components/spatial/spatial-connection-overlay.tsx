"use client";

import { motion } from "framer-motion";
import { createCurvePath } from "@/lib/spatial";

// Animated SVG overlay drawing curved connections between spatial nodes.
/** A curved link between two points in a spatial scene. */
type Connection = {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
  active?: boolean;
  bend?: number;
};

/** Renders animated connection curves for a set of spatial links. */
export function SpatialConnectionOverlay({
  connections,
  viewBox = "0 0 1000 700",
}: {
  connections: Connection[];
  viewBox?: string;
}) {
  return (
    <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox={viewBox} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="connectionBlue" x1="140" y1="150" x2="860" y2="560" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(214,227,243,0)" />
          <stop offset="0.5" stopColor="rgba(142,175,216,0.92)" />
          <stop offset="1" stopColor="rgba(74,121,202,0.2)" />
        </linearGradient>
        <linearGradient id="connectionGold" x1="140" y1="150" x2="860" y2="560" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(225,200,151,0)" />
          <stop offset="0.48" stopColor="rgba(225,200,151,0.95)" />
          <stop offset="1" stopColor="rgba(225,200,151,0.24)" />
        </linearGradient>
      </defs>
      {connections.map((connection) => (
        <g key={connection.id}>
          {(() => {
            const path = createCurvePath(connection.from, connection.to, connection.bend);

            return (
              <>
                <path
                  d={path}
                  stroke={connection.active ? "rgba(225, 200, 151, 0.24)" : "rgba(214, 227, 243, 0.12)"}
                  strokeWidth="0.95"
                  strokeLinecap="round"
                  strokeDasharray="4 10"
                />
                <motion.path
                  d={path}
                  stroke={connection.active ? "url(#connectionGold)" : "url(#connectionBlue)"}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: connection.active ? 0.96 : 0.4 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </>
            );
          })()}
        </g>
      ))}
    </svg>
  );
}
