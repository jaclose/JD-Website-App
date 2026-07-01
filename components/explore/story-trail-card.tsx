import { GlowCard } from "@/components/common/glow-card";

// Card highlighting a narrative "story trail" through the ideas.
/** Renders a story trail card. */
export function StoryTrailCard({
  title,
  summary,
}: {
  title: string;
  summary: string;
}) {
  return (
    <GlowCard accent="silver" className="rounded-[28px] p-6">
      <p className="eyebrow">Story trail</p>
      <h3 className="mt-4 font-display text-[1.55rem] leading-tight text-text-strong">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-text-muted">{summary}</p>
    </GlowCard>
  );
}
