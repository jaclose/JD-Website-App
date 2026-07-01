// Depth-model constants and helpers for the layered spatial scenes.
/** Named depth layers used to position spatial elements. */
export type SpatialDepth =
  | "bg"
  | "env"
  | "anchor"
  | "panel-far"
  | "panel-mid"
  | "panel-near"
  | "copy"
  | "overlay";

/** Scale factor applied at each depth layer. */
export const depthScales: Record<SpatialDepth, number> = {
  bg: 0.98,
  env: 0.992,
  anchor: 1,
  "panel-far": 0.965,
  "panel-mid": 0.985,
  "panel-near": 1,
  copy: 1,
  overlay: 1,
};

/** Z-index value for each depth layer. */
export const depthZ: Record<SpatialDepth, number> = {
  bg: 0,
  env: 18,
  anchor: 40,
  "panel-far": 16,
  "panel-mid": 34,
  "panel-near": 56,
  copy: 68,
  overlay: 90,
};

/** Parallax movement strength for each depth layer. */
export const parallaxIntensity: Record<SpatialDepth, number> = {
  bg: 8,
  env: 12,
  anchor: 16,
  "panel-far": 10,
  "panel-mid": 16,
  "panel-near": 22,
  copy: 6,
  overlay: 4,
};

/** Builds an SVG cubic-curve path connecting two points. */
export function createCurvePath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  bend = 0.12,
) {
  const dx = to.x - from.x;
  const control1 = {
    x: from.x + dx * 0.35,
    y: from.y - Math.abs(dx) * bend,
  };
  const control2 = {
    x: to.x - dx * 0.28,
    y: to.y - Math.abs(dx) * bend * 0.6,
  };

  return `M ${from.x} ${from.y} C ${control1.x} ${control1.y}, ${control2.x} ${control2.y}, ${to.x} ${to.y}`;
}
