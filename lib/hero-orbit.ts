import type { HeroOrbitPath } from "@/data/types";

// Geometry helpers for projecting and drawing the hero orbit ellipses.
/** Center coordinates of an orbit system. */
export type OrbitCenter = {
  x: number;
  y: number;
};

/** A single projected point on an orbit path. */
export type OrbitPoint = {
  x: number;
  y: number;
};

function toRadians(angle: number) {
  return (angle * Math.PI) / 180;
}

function normalizeEndAngle(startAngle: number, endAngle: number) {
  return endAngle <= startAngle ? endAngle + 360 : endAngle;
}

/** Projects an orbit angle onto an ellipse to get an x/y point. */
export function projectOrbitPoint(
  path: Pick<HeroOrbitPath, "radiusX" | "radiusY" | "rotation">,
  angle: number,
  center: OrbitCenter,
): OrbitPoint {
  const orbitAngle = toRadians(angle);
  const rotation = toRadians(path.rotation);
  const ellipseX = path.radiusX * Math.cos(orbitAngle);
  const ellipseY = path.radiusY * Math.sin(orbitAngle);

  return {
    x: center.x + ellipseX * Math.cos(rotation) - ellipseY * Math.sin(rotation),
    y: center.y + ellipseX * Math.sin(rotation) + ellipseY * Math.cos(rotation),
  };
}

/** Builds an SVG path string tracing an orbit between its start and end angles. */
export function buildOrbitPath(path: HeroOrbitPath, center: OrbitCenter, segments = 72) {
  const points: OrbitPoint[] = [];
  const normalizedEndAngle = normalizeEndAngle(path.startAngle, path.endAngle);

  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments;
    const angle = path.startAngle + (normalizedEndAngle - path.startAngle) * progress;
    points.push(projectOrbitPoint(path, angle, center));
  }

  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`,
    )
    .join(" ");
}

/** Resolves the stacking order for an orbit's depth plane. */
export function resolveOrbitPlaneOrder(plane: HeroOrbitPath["plane"]) {
  return plane === "back" ? 0 : 1;
}
