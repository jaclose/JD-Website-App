"use client";

import { cn } from "@/lib/cn";

// Interactive positioned marker for a single node in the idea tree.
/** Renders a selectable idea-tree node with its label. */
export function IdeaNode({
  label,
  x,
  y,
  active,
  muted,
  onSelect,
}: {
  label: string;
  x: number;
  y: number;
  active: boolean;
  muted: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className="absolute -translate-x-1/2 -translate-y-1/2 text-left transition"
      style={{ left: `${x}%`, top: `${y}%`, opacity: muted ? 0.26 : 1 }}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
    >
      <span className="relative block">
        <span className={cn("absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl", active ? "bg-accent-gold/20" : "bg-brand-silver-blue/12")} />
        <span className={cn("relative flex h-5 w-5 items-center justify-center rounded-full border", active ? "border-accent-gold/60 bg-accent-gold/18" : "border-brand-silver-blue/35 bg-bg-2/78")}>
          <span className="h-2.5 w-2.5 rounded-full bg-text-strong" />
        </span>
      </span>
      <span className="mt-3 inline-flex rounded-full border border-border-soft/80 bg-bg-2/56 px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-text-body">
        {label}
      </span>
    </button>
  );
}
