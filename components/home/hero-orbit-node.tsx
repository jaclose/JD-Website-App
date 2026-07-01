"use client";

import { motion } from "framer-motion";
import { BookOpen, Compass, NotebookPen, Sparkles, type LucideIcon } from "lucide-react";
import type { AccentTone, HeroOrbitIcon, HeroOrbitNode as HeroOrbitNodeData } from "@/data/types";
import { OrbitNodeInfoPanel } from "@/components/home/orbit-node-info-panel";
import { useOrbitIdleMotion } from "@/hooks/use-orbit-idle-motion";
import { cn } from "@/lib/cn";

const orbitIconMap: Record<HeroOrbitIcon, LucideIcon> = {
  sparkles: Sparkles,
  "book-open": BookOpen,
  notebook: NotebookPen,
  compass: Compass,
};

// Interactive hero orbit node with idle drift, accent styling, and info panel.
/** Per-accent class maps for orbit node surfaces, icons, and glows. */
export const orbitAccentClasses: Record<
  AccentTone,
  {
    capsuleIdle: string;
    capsuleActive: string;
    icon: string;
    glow: string;
    haze: string;
    ring: string;
    bloom: string;
  }
> = {
  blue: {
    capsuleIdle:
      "border-brand-silver-blue/24 bg-[linear-gradient(180deg,rgba(16,30,46,0.92),rgba(7,14,24,0.84))]",
    capsuleActive:
      "border-brand-silver-blue/44 bg-[linear-gradient(180deg,rgba(19,36,56,0.96),rgba(8,17,29,0.92))]",
    icon: "border-brand-silver-blue/40 bg-brand-royal/14 text-brand-pale-blue",
    glow: "bg-[radial-gradient(circle,rgba(74,121,202,0.34),rgba(74,121,202,0))]",
    haze: "rgba(74,121,202,0.15)",
    ring: "rgba(174,205,245,0.74)",
    bloom:
      "border-brand-silver-blue/34 bg-[radial-gradient(circle,rgba(126,167,224,0.34),rgba(24,45,72,0.18)_34%,rgba(24,45,72,0)_78%)]",
  },
  gold: {
    capsuleIdle:
      "border-accent-gold/22 bg-[linear-gradient(180deg,rgba(16,29,44,0.92),rgba(7,14,24,0.84))]",
    capsuleActive:
      "border-accent-gold/44 bg-[linear-gradient(180deg,rgba(20,34,50,0.96),rgba(8,17,29,0.92))]",
    icon: "border-accent-gold/42 bg-accent-gold/14 text-accent-gold-soft",
    glow: "bg-[radial-gradient(circle,rgba(224,200,147,0.32),rgba(224,200,147,0))]",
    haze: "rgba(224,200,147,0.1)",
    ring: "rgba(223,200,154,0.72)",
    bloom:
      "border-accent-gold/34 bg-[radial-gradient(circle,rgba(224,200,147,0.36),rgba(117,86,38,0.18)_36%,rgba(117,86,38,0)_78%)]",
  },
  silver: {
    capsuleIdle:
      "border-border-mid/22 bg-[linear-gradient(180deg,rgba(16,29,44,0.92),rgba(7,14,24,0.84))]",
    capsuleActive:
      "border-border-mid/46 bg-[linear-gradient(180deg,rgba(20,35,52,0.96),rgba(8,16,28,0.92))]",
    icon: "border-border-mid/40 bg-text-strong/8 text-text-strong",
    glow: "bg-[radial-gradient(circle,rgba(214,227,243,0.3),rgba(214,227,243,0))]",
    haze: "rgba(214,227,243,0.11)",
    ring: "rgba(226,236,247,0.72)",
    bloom:
      "border-border-mid/34 bg-[radial-gradient(circle,rgba(214,227,243,0.3),rgba(40,52,69,0.18)_36%,rgba(40,52,69,0)_78%)]",
  },
};

/** Percentage-based position of a node within the scene. */
export type OrbitNodePosition = {
  xPercent: number;
  yPercent: number;
};

/** A hero orbit node paired with its computed scene position. */
export type PositionedHeroOrbitNode = HeroOrbitNodeData & {
  position: OrbitNodePosition;
};

const visibilityClassMap = {
  all: "block",
  "tablet-up": "hidden md:block",
  desktop: "hidden lg:block",
} as const;

type HeroOrbitNodeProps = {
  node: PositionedHeroOrbitNode;
  active: boolean;
  transitioning: boolean;
  reducedMotion: boolean;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onSelect: (node: PositionedHeroOrbitNode) => void;
};

/** Renders a single interactive orbit node with its hover info panel. */
export function HeroOrbitNode({
  node,
  active,
  transitioning,
  reducedMotion,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: HeroOrbitNodeProps) {
  const Icon = orbitIconMap[node.icon];
  const accent = orbitAccentClasses[node.accent];
  const drift = useOrbitIdleMotion(node.drift, !reducedMotion && !transitioning);

  return (
    <motion.div
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2 will-change-transform",
        visibilityClassMap[node.visibility ?? "all"],
      )}
      style={{
        left: `${node.position.xPercent}%`,
        top: `${node.position.yPercent}%`,
        x: drift.x,
        y: drift.y,
        zIndex: active ? 40 : node.secondary ? 24 : 30,
      }}
    >
      <motion.button
        type="button"
        className={cn(
          "group relative min-w-[10.25rem] rounded-full px-1 py-1 text-left shadow-[0_1px_0_rgba(246,241,232,0.05)_inset,0_18px_54px_rgba(0,0,0,0.34)] backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-silver-blue/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-1",
          node.secondary && !active && "opacity-90",
          transitioning && "pointer-events-none opacity-0",
        )}
        onMouseEnter={() => onHoverStart(node.id)}
        onMouseLeave={() => onHoverEnd(node.id)}
        onFocus={() => onHoverStart(node.id)}
        onBlur={() => onHoverEnd(node.id)}
        onClick={() => onSelect(node)}
        aria-label={`${node.title}. ${node.description}`}
        animate={{
          scale: active ? 1.14 : node.secondary ? 0.975 : 1,
          y: active ? -7 : 0,
        }}
        transition={{
          duration: reducedMotion ? 0.16 : 0.36,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileTap={reducedMotion ? undefined : { scale: active ? 1.08 : 0.98 }}
      >
        <motion.span
          className={cn(
            "pointer-events-none absolute inset-x-2 top-1/2 h-14 -translate-y-1/2 rounded-full blur-2xl transition-opacity",
            accent.glow,
          )}
          animate={{ opacity: active ? 1 : 0.54, scale: active ? 1.26 : 1 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />

        <span
          className={cn(
            "relative flex items-center gap-3 rounded-full border px-3.5 py-3 transition-[border-color,background-color,box-shadow] duration-300 ease-[var(--ease-standard)] before:pointer-events-none before:absolute before:inset-x-4 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
            active ? accent.capsuleActive : accent.capsuleIdle,
            active && "shadow-[0_16px_44px_rgba(0,0,0,0.38)]",
          )}
        >
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-[0_10px_28px_rgba(0,0,0,0.26)] transition-transform duration-300 ease-[var(--ease-standard)]",
              accent.icon,
              active && "scale-105",
            )}
          >
            <Icon className="h-[1.05rem] w-[1.05rem]" />
          </span>

          <span className="min-w-0">
            <span className="block text-[0.52rem] uppercase tracking-[0.24em] text-text-faint">
              {node.eyebrow}
            </span>
            <span className="mt-1 block truncate font-display text-[0.96rem] leading-none text-text-strong">
              {node.title}
            </span>
          </span>
        </span>
      </motion.button>

      <OrbitNodeInfoPanel
        active={active}
        eyebrow={node.navigationKind === "route" ? "Route" : "Section"}
        title={node.title}
        description={node.description}
        accentColor={active ? accent.ring : "rgba(182,197,219,0.4)"}
      >
        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-text-faint">
          {node.navigationKind === "route" ? "Open route" : "Scroll section"}
        </p>
      </OrbitNodeInfoPanel>
    </motion.div>
  );
}
