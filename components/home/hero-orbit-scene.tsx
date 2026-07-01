import Link from "next/link";
import type { HeroCopy, HeroOrbitNode, HeroOrbitPath, HomeMovement } from "@/data/types";
import { CrescentMoonAnchor } from "@/components/home/crescent-moon-anchor";
import { HeroMovementBridge } from "@/components/home/hero-movement-bridge";
import { buildOrbitPath, projectOrbitPoint, type OrbitCenter } from "@/lib/hero-orbit";

const VIEWBOX = {
  width: 760,
  height: 650,
};

const ORBIT_CENTER: OrbitCenter = {
  x: 380,
  y: 316,
};

const visibilityClassMap = {
  all: "block",
  "tablet-up": "hidden md:block",
  desktop: "hidden lg:block",
} as const;

const accentClassMap = {
  blue: {
    orbit: "rgba(160, 198, 245, 0.22)",
    trim: "border-brand-silver-blue/28",
    surface:
      "bg-[linear-gradient(180deg,rgba(17,30,46,0.9),rgba(8,15,24,0.82))]",
    icon: "border-brand-silver-blue/40 bg-brand-royal/14 text-brand-pale-blue",
    dot: "bg-brand-silver-blue",
  },
  gold: {
    orbit: "rgba(216, 193, 143, 0.2)",
    trim: "border-accent-gold/26",
    surface:
      "bg-[linear-gradient(180deg,rgba(18,30,45,0.9),rgba(8,15,24,0.82))]",
    icon: "border-accent-gold/42 bg-accent-gold/14 text-accent-gold-soft",
    dot: "bg-accent-gold-soft",
  },
  silver: {
    orbit: "rgba(220, 230, 242, 0.22)",
    trim: "border-border-mid/32",
    surface:
      "bg-[linear-gradient(180deg,rgba(17,30,46,0.9),rgba(8,15,24,0.82))]",
    icon: "border-border-mid/40 bg-text-strong/8 text-text-strong",
    dot: "bg-text-strong/80",
  },
} as const;

function HeroOrbitLink({
  node,
  xPercent,
  yPercent,
}: {
  node: HeroOrbitNode;
  xPercent: number;
  yPercent: number;
}) {
  const accent = accentClassMap[node.accent];
  const visibilityClass = visibilityClassMap[node.visibility ?? "all"];

  const content = (
    <span
      className={`relative flex min-w-[8.9rem] items-center gap-3 rounded-full border px-3 py-2.5 text-left shadow-[0_1px_0_rgba(246,241,232,0.05)_inset,0_18px_54px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-[var(--ease-standard)] hover:scale-[1.04] sm:min-w-[10.4rem] sm:px-3.5 sm:py-3 ${accent.trim} ${accent.surface}`}
    >
      <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/28 to-transparent" />
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-[0_8px_24px_rgba(0,0,0,0.22)] ${accent.icon}`}
      >
        <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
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
  );

  const sharedProps = {
    className: `absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-silver-blue/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-1 ${visibilityClass}`,
    style: {
      left: `${xPercent}%`,
      top: `${yPercent}%`,
      zIndex: node.depth === "near" ? 20 : 16,
    },
    "aria-label": `${node.title}. ${node.description}`,
  } as const;

  if (node.navigationKind === "route") {
    return (
      <Link href={node.href} {...sharedProps}>
        {content}
      </Link>
    );
  }

  return (
    <a href={node.href} {...sharedProps}>
      {content}
    </a>
  );
}

// Static (non-animated) hero orbit scene with the crescent anchor and link nodes.
/** Props for HeroOrbitScene. */
type HeroOrbitSceneProps = {
  copy: HeroCopy;
  orbitNodes: HeroOrbitNode[];
  orbitPaths: HeroOrbitPath[];
  nextMovement?: HomeMovement;
};

/** Renders the full hero orbit scene: copy, orbits, anchor, and link nodes. */
export function HeroOrbitScene({
  copy,
  orbitNodes,
  orbitPaths,
  nextMovement,
}: HeroOrbitSceneProps) {
  const positionedNodes = orbitNodes.map((node) => {
    const path = orbitPaths.find((item) => item.id === node.orbitId);

    if (!path) {
      throw new Error(`Missing orbit path for node "${node.id}"`);
    }

    const point = projectOrbitPoint(path, node.angle, ORBIT_CENTER);

    return {
      ...node,
      xPercent: (point.x / VIEWBOX.width) * 100,
      yPercent: (point.y / VIEWBOX.height) * 100,
    };
  });

  const backPaths = orbitPaths.filter((path) => path.plane === "back");
  const frontPaths = orbitPaths.filter((path) => path.plane === "front");

  return (
    <section className="relative min-h-[88svh]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[44px]" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,14,24,0.16),rgba(6,12,20,0.36)_34%,rgba(4,8,15,0.66)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(142,175,216,0.12),transparent_18%),radial-gradient(circle_at_20%_20%,rgba(74,121,202,0.1),transparent_18%),radial-gradient(circle_at_80%_18%,rgba(214,227,243,0.06),transparent_18%),radial-gradient(circle_at_50%_64%,rgba(183,147,96,0.06),transparent_16%)]" />
        <div className="absolute inset-[6%] rounded-[40px] border border-border-soft/10" />
        <div className="absolute inset-x-[18%] top-[12%] h-px bg-[linear-gradient(90deg,transparent,rgba(214,227,243,0.18),transparent)]" />
        <div className="absolute inset-x-[16%] bottom-[12%] h-px bg-[linear-gradient(90deg,transparent,rgba(214,227,243,0.12),transparent)]" />
      </div>

      <div className="relative z-10 flex min-h-[88svh] flex-col items-center px-6 py-8 text-center md:px-10 md:py-10">
        <div className="inline-flex items-center gap-3 rounded-full border border-border-mid/38 bg-[linear-gradient(180deg,rgba(15,28,43,0.82),rgba(7,13,22,0.72))] px-4 py-2 text-[0.62rem] uppercase tracking-[0.24em] text-text-body shadow-panel">
          <span className="h-2 w-2 rounded-full bg-brand-silver-blue/80 shadow-[0_0_18px_rgba(142,175,216,0.4)]" />
          <span>Jafar Dabbagh / DabbaghMed</span>
        </div>

        <p className="eyebrow mt-8">{copy.eyebrow}</p>
        <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.9rem,6vw,5.25rem)] leading-[0.95] tracking-[var(--tracking-tight)] text-text-strong">
          {copy.title}
        </h1>
        <p className="mt-5 max-w-[36rem] text-[0.96rem] leading-7 text-text-body md:text-[1rem]">
          {copy.description}
        </p>

        <div className="relative mt-10 w-full max-w-[47rem]">
          <div className="relative aspect-[760/650] w-full">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
              fill="none"
              aria-hidden="true"
            >
              {backPaths.map((path) => (
                <path
                  key={path.id}
                  d={buildOrbitPath(path, ORBIT_CENTER, 88)}
                  stroke={accentClassMap[path.accent ?? "silver"].orbit}
                  strokeWidth={path.strokeWidth}
                  strokeOpacity={path.opacity}
                  strokeDasharray={path.dashArray}
                  strokeLinecap="round"
                />
              ))}
            </svg>

            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <CrescentMoonAnchor className="h-[17rem] w-[17rem] sm:h-[19rem] sm:w-[19rem] lg:h-[22rem] lg:w-[22rem]" />
            </div>

            <svg
              className="pointer-events-none absolute inset-0 z-[12] h-full w-full"
              viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
              fill="none"
              aria-hidden="true"
            >
              {frontPaths.map((path) => (
                <path
                  key={path.id}
                  d={buildOrbitPath(path, ORBIT_CENTER, 88)}
                  stroke={accentClassMap[path.accent ?? "silver"].orbit}
                  strokeWidth={path.strokeWidth}
                  strokeOpacity={path.opacity}
                  strokeDasharray={path.dashArray}
                  strokeLinecap="round"
                />
              ))}
              {positionedNodes.map((node) => (
                <circle
                  key={`marker-${node.id}`}
                  cx={(node.xPercent / 100) * VIEWBOX.width}
                  cy={(node.yPercent / 100) * VIEWBOX.height}
                  r={node.secondary ? 2.6 : 3.2}
                  fill={node.accent === "gold" ? "rgba(216,193,143,0.78)" : "rgba(214,227,243,0.72)"}
                />
              ))}
            </svg>

            {positionedNodes.map((node) => (
              <HeroOrbitLink
                key={node.id}
                node={node}
                xPercent={node.xPercent}
                yPercent={node.yPercent}
              />
            ))}
          </div>
        </div>

        <p className="mt-6 text-[0.66rem] uppercase tracking-[0.24em] text-text-faint">
          {copy.guidance}
        </p>

        <HeroMovementBridge nextMovement={nextMovement} />
      </div>
    </section>
  );
}
