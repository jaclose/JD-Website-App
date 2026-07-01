import type { Essay } from "@/data";
import { LinkButton } from "@/components/common/link-button";
import { MetaRow } from "@/components/common/meta-row";
import { ThemePills } from "@/components/read/theme-pills";
import { GlowCard } from "@/components/common/glow-card";

// Standard essay card for the read archive grid.
/** Renders an essay summary card. */
export function EssayCard({ essay }: { essay: Essay }) {
  return (
    <GlowCard accent="blue" className="h-full rounded-[30px] p-6">
      <ThemePills tags={essay.themeTags} />
      <h3 className="mt-5 font-display text-[1.75rem] leading-tight text-text-strong">{essay.title}</h3>
      {essay.subtitle ? <p className="mt-3 text-sm leading-7 text-text-body">{essay.subtitle}</p> : null}
      <p className="mt-4 text-sm leading-7 text-text-muted">{essay.excerpt}</p>
      <MetaRow className="mt-6" items={[essay.readTime, essay.date]} />
      <div className="mt-7">
        <LinkButton href={`/read/${essay.slug}`} variant="tertiary" trailingIcon className="px-0">
          Read this piece
        </LinkButton>
      </div>
    </GlowCard>
  );
}
