// Central design tokens for colors, surfaces, motion, and depth.
/** Master design token set for the visual system. */
export const designTokens = {
  colors: {
    bgCanvas: "#040B14",
    bg0: "#07101A",
    bg1: "#0B1624",
    bg2: "#102033",
    bg3: "#13273D",
    bgShell: "#16273C",
    bgElevated: "#1A2D46",
    textStrong: "#F6F1E8",
    textBody: "#D7E0EA",
    textMuted: "#A8B8CB",
    textFaint: "#72839A",
    royal: "#2F5FAF",
    royal2: "#4A79CA",
    silverBlue: "#8EAFD8",
    paleBlue: "#D6E3F3",
    gold: "#C7A36A",
    goldSoft: "#E1C897",
    silver: "#BEC7D4",
    silverBright: "#E2E9F1",
  },
  surfaces: {
    glass: "linear-gradient(180deg, rgba(20, 34, 54, 0.82), rgba(10, 18, 30, 0.68))",
    feature:
      "radial-gradient(circle at 18% 14%, rgba(224, 200, 147, 0.14), transparent 32%), linear-gradient(180deg, rgba(21, 35, 57, 0.9), rgba(9, 17, 29, 0.76))",
    lacquer:
      "linear-gradient(180deg, rgba(27, 45, 70, 0.62), rgba(12, 20, 34, 0.54))",
  },
  motion: {
    fast: 180,
    base: 300,
    slow: 620,
    slower: 840,
  },
  depth: {
    bg: 0,
    env: 18,
    anchor: 40,
    panelFar: 16,
    panelMid: 34,
    panelNear: 56,
    copy: 68,
    overlay: 90,
  },
} as const;

/** Shortcut to the color tokens. */
export const colorTokens = designTokens.colors;
/** Shortcut to the depth tokens. */
export const depthTokens = designTokens.depth;
