import type { Essay } from "@/data";
import { LinkButton } from "@/components/common/link-button";
import { MetaRow } from "@/components/common/meta-row";
import { ThemePills } from "@/components/read/theme-pills";
import { GlowCard } from "@/components/common/glow-card";

// Large flagship essay card highlighting the featured piece.
/** Renders the featured essay card. */
export function EssayFeatureCard({ essay }: { essay: Essay }) {
  return (
    <GlowCard accent="gold" className="rounded-[36px] p-8 md:p-10">
      <p className="eyebrow">Flagship essay</p>
      <h2 className="mt-4 font-display text-[2.7rem] leading-[1.02] text-text-strong">
        {essay.title}
      </h2>
      {essay.subtitle ? <p className="mt-4 text-[1.08rem] leading-8 text-text-body">{essay.subtitle}</p> : null}
      <p className="mt-6 max-w-[52ch] text-[1rem] leading-8 text-text-muted">{essay.excerpt}</p>
      <MetaRow className="mt-8" items={[essay.readTime, essay.date]} />
      <div className="mt-5">
        <ThemePills tags={essay.themeTags} />
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        <LinkButton href={`/read/${essay.slug}`} trailingIcon>
          Read essay
        </LinkButton>
        {essay.audioUrl ? (
          <LinkButton href="/audio" variant="secondary">
            Listen
          </LinkButton>
        ) : null}
      </div>
    </GlowCard>
  );
}
