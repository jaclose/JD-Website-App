import type { Variants } from "framer-motion";

type BezierEase = [number, number, number, number];

// Shared Framer Motion tokens and reusable animation variants.
/** Standard animation durations in seconds. */
export const durations = {
  fast: 0.18,
  base: 0.3,
  slow: 0.6,
  slower: 0.8,
  ambientShort: 3.4,
  ambientLong: 6.4,
};

/** Named cubic-bezier easing curves. */
export const easings: Record<"standard" | "calm" | "exit", BezierEase> = {
  standard: [0.22, 1, 0.36, 1],
  calm: [0.25, 0.46, 0.45, 0.94],
  exit: [0.4, 0, 1, 1],
};

/** Fade-and-rise reveal for full page transitions. */
export const pageReveal: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.standard },
  },
};

/** Fade-and-rise reveal for individual sections. */
export const sectionReveal: Variants = {
  initial: { opacity: 0, y: 22 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.slow, ease: easings.standard },
  },
};

/** Container variant that staggers its children's reveals. */
export const staggerContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

/** Child variant paired with the stagger container. */
export const staggerItem: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.standard },
  },
};

/** Factory for a fade-up variant with a custom rise distance. */
export const fadeUp = (distance = 18): Variants => ({
  initial: { opacity: 0, y: distance },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.standard },
  },
});

/** Subtle scale-and-fade reveal. */
export const scaleFade: Variants = {
  initial: { opacity: 0, scale: 0.985 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: durations.base, ease: easings.standard },
  },
};

/** Draws an SVG path from empty to full. */
export const drawPath: Variants = {
  initial: { pathLength: 0, opacity: 0 },
  animate: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.4, ease: easings.calm },
  },
};

/** Factory for a looping vertical float animation. */
export const ambientFloat = (distance = 10): Variants => ({
  animate: {
    y: [0, -distance, 0],
    transition: {
      duration: durations.ambientLong,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
});

/** Looping opacity and scale pulse for halo elements. */
export const pulseHalo: Variants = {
  animate: {
    opacity: [0.28, 0.64, 0.28],
    scale: [0.98, 1.02, 0.98],
    transition: {
      duration: durations.ambientShort,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};
