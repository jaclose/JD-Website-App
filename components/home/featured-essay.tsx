import { essays } from "@/data";
import { MotionReveal } from "@/components/common/motion-reveal";
import { SectionShell } from "@/components/layout/section-shell";
import { GlowCard } from "@/components/common/glow-card";
import { MetaRow } from "@/components/common/meta-row";
import { LinkButton } from "@/components/common/link-button";

const featuredEssay = essays.find((essay) => essay.featured) ?? essays[0];

// Home section spotlighting the featured essay.
/** Renders the home-page featured essay block. */
export function FeaturedEssay() {
  return (
    <SectionShell id="featured-writing">
      <MotionReveal>
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <GlowCard accent="gold" className="rounded-[36px] p-8 md:p-10">
            <p className="eyebrow">Featured reading</p>
            <h2 className="mt-4 font-display text-[2.5rem] leading-[1.02] text-text-strong md:text-[3.2rem]">
              {featuredEssay.title}
            </h2>
            {featuredEssay.subtitle ? (
              <p className="mt-4 text-[1.08rem] leading-8 text-text-body">{featuredEssay.subtitle}</p>
            ) : null}
            <p className="mt-6 max-w-[54ch] text-[1rem] leading-8 text-text-muted">{featuredEssay.excerpt}</p>
            <MetaRow
              className="mt-8"
              items={[featuredEssay.readTime, featuredEssay.date, featuredEssay.themeTags.join(" / ")]}
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <LinkButton href={`/read/${featuredEssay.slug}`} trailingIcon>
                Read essay
              </LinkButton>
              {featuredEssay.audioUrl ? (
                <LinkButton href="/audio" variant="secondary">
                  Listen
                </LinkButton>
              ) : null}
            </div>
          </GlowCard>
          <div className="glass-surface-featured rounded-[34px] p-8 lg:translate-y-10">
            <p className="eyebrow">Offset line</p>
            <blockquote className="mt-4 font-display text-[2rem] leading-tight text-text-strong">
              “{featuredEssay.subtitle ?? featuredEssay.summaryLine}”
            </blockquote>
            <p className="mt-6 text-sm leading-7 text-text-muted">
              Writing remains the clearest proof on the site. One strong piece should anchor the
              rest.
            </p>
          </div>
        </div>
      </MotionReveal>
    </SectionShell>
  );
}
