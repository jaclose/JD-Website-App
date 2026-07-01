import type { Pursuit } from "@/data";
import { TagPill } from "@/components/common/tag-pill";
import { GlowCard } from "@/components/common/glow-card";

// Card summarizing a single ongoing pursuit.
/** Renders a pursuit card with type, status, and note. */
export function PursuitCard({ pursuit }: { pursuit: Pursuit }) {
  return (
    <GlowCard accent="blue" className="h-full rounded-[28px] p-6">
      <div className="flex items-center justify-between gap-3">
        <TagPill accent="blue">{pursuit.type}</TagPill>
        <span className="meta-text">{pursuit.status}</span>
      </div>
      <h3 className="mt-5 font-display text-[1.55rem] leading-tight text-text-strong">{pursuit.title}</h3>
      <p className="mt-4 text-sm leading-7 text-text-muted">{pursuit.note}</p>
      <p className="mt-6 meta-text">{pursuit.updatedAt}</p>
    </GlowCard>
  );
}
