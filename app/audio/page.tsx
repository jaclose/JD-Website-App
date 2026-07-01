import { audioPieces } from "@/data";
import { PageShell } from "@/components/layout/page-shell";
import { SectionShell } from "@/components/layout/section-shell";
import { SectionHeading } from "@/components/common/section-heading";
import { GlowCard } from "@/components/common/glow-card";
import { TagPill } from "@/components/common/tag-pill";

// Public audio route: featured and listed spoken-word pieces.
/** Renders the audio page. */
export default function AudioPage() {
  return (
    <PageShell>
      <SectionShell>
        <div className="glass-surface rounded-[38px] p-6 md:p-10">
          <SectionHeading
            eyebrow="Audio"
            title="Listen to essays, notes, and spoken thought"
            description="A calmer format for reflective work, designed to feel intimate and uncluttered."
          />
        </div>
      </SectionShell>
      <SectionShell className="pt-4">
        <GlowCard accent="gold" className="rounded-[34px] p-6 md:p-8">
          <p className="eyebrow">Featured audio piece</p>
          <h2 className="mt-4 font-display text-[2.2rem] leading-tight text-text-strong">
            {audioPieces[0]?.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-text-muted">{audioPieces[0]?.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {audioPieces[0]?.themeTags.map((tag) => (
              <TagPill key={tag} accent="gold">
                {tag}
              </TagPill>
            ))}
          </div>
        </GlowCard>
        <div className="mt-6 grid gap-5">
          {audioPieces.map((piece, index) => (
            <GlowCard key={piece.id} accent={index === 0 ? "gold" : "silver"} className="rounded-[28px] p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-[1.65rem] text-text-strong">{piece.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{piece.summary}</p>
                </div>
                <p className="meta-text">
                  {piece.duration} / {piece.date}
                </p>
              </div>
            </GlowCard>
          ))}
        </div>
      </SectionShell>
    </PageShell>
  );
}
